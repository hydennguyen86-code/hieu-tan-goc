/* b8-skin-temperature - Skin and thermoregulation (Science 8, Chapter VII, Lesson 39, SGK KHTN 8 KNTT pp. 160-164).
 * Reuses drawing helpers from lessons/b8-skin-temperature/widgets.js so pictures and lab stay consistent.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, arrow = KL.svg.arrow;
  var M = KL.widgets['b8-skin-temperature/thermo-lab'].model, D = M.draw;
  var INK = '#1e293b', MUTED = '#64748b', HEAT = '#ea580c', COLD = '#2563eb', GREEN = '#15803d', TEAL = '#0f766e';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function pic(inner, h) {
    h = h || 230;
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function lab(x, y, vi, en, color, size, anchor) { return T(x, y, vi, en, { size: size || 18, weight: 700, fill: color || INK, anchor: anchor }); }
  function box(x, y, w, h, stroke, fill) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + (fill || '#fff') + '" stroke="' + stroke + '" stroke-width="2.5"/>'; }

  /* ---------------- figures ---------------- */
  var picHot = pic(D.thermoSvg('hot'), 260);
  var picCold = pic(D.thermoSvg('cold'), 260);
  var picLayers = pic(D.layersSvg({ active: 'dermis' }), 270);
  var picClean = pic(D.careSvg('clean'), 210);
  var picDirty = pic(D.careSvg('dirty'), 210);
  var picNerveSkin = pic(
    box(16, 40, 108, 114, HEAT, '#ffedd5') + lab(70, 84, 'Thụ quan', 'Receptors', HEAT, 18) + lab(70, 122, 'ở da', 'in skin', INK, 18) +
    arrow(126, 96, 152, 96, COLD, 5) +
    box(154, 40, 96, 114, COLD, '#dbeafe') + lab(202, 84, 'Não bộ', 'Brain', COLD, 18) + lab(202, 122, 'xử lí', 'decides', INK, 18) +
    arrow(252, 96, 278, 96, GREEN, 5) +
    box(280, 40, 104, 114, GREEN, '#dcfce7') + lab(332, 84, 'Mạch, mồ hôi', 'Vessels, sweat', GREEN, 18) + lab(332, 122, '& run cơ', '& shiver', INK, 18) +
    lab(200, 198, 'Phản xạ thần kinh điều hoà thân nhiệt', 'Nervous reflex regulates temperature', INK, 18), 224);

  /* ---- open-source idea batch 1 (OpenSciEd 6.2 / 6.3, idea only; drawings and wording our own) ---- */
  var BLOOD = '#dc2626', SWEAT = '#2563eb', SKY = '#0ea5e9', EPI = '#fed7aa', EPI_EDGE = '#c2410c', DERM = '#fecdd3', DERM_EDGE = '#e11d48', HAIR = '#78350f';
  function path(d, color, w, extra) { return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>'; }
  function dot(cx, cy, r, fill, cls) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"/>'; }
  /* wavy arrow going straight up from (x, y1) to (x, y2) */
  function waveUp(x, y1, y2, color, w, cls, dash) {
    var d = 'M' + x + ',' + y1, n = Math.max(2, Math.round((y1 - y2 - 8) / 10)), step = (y1 - y2 - 8) / n;
    for (var i = 0; i < n; i++) d += ' Q' + (x + (i % 2 ? -6 : 6)) + ',' + (y1 - step * (i + 0.5)).toFixed(1) + ' ' + x + ',' + (y1 - step * (i + 1)).toFixed(1);
    return '<g' + (cls ? ' class="' + cls + '"' : '') + '>' + path(d, color, w, dash ? ' stroke-dasharray="5 5"' : '') + arrow(x, y2 + 8, x, y2, color, w) + '</g>';
  }
  /* wavy arrow going right from (x1, y) to (x2, y) */
  function waveRight(x1, x2, y, color, w, cls) {
    var d = 'M' + x1 + ',' + y, n = Math.max(2, Math.round((x2 - x1 - 8) / 14)), step = (x2 - x1 - 8) / n;
    for (var i = 0; i < n; i++) d += ' Q' + (x1 + step * (i + 0.5)).toFixed(1) + ',' + (y + (i % 2 ? 7 : -7)) + ' ' + (x1 + step * (i + 1)).toFixed(1) + ',' + y;
    return '<g' + (cls ? ' class="' + cls + '"' : '') + '>' + path(d, color, w) + arrow(x2 - 8, y, x2, y, color, w) + '</g>';
  }
  function sun(cx, cy) {
    var s = '';
    for (var k = 0; k < 8; k++) {
      var a = k * Math.PI / 4;
      s += path('M' + (cx + 15 * Math.cos(a)).toFixed(1) + ',' + (cy + 15 * Math.sin(a)).toFixed(1) + ' L' + (cx + 21 * Math.cos(a)).toFixed(1) + ',' + (cy + 21 * Math.sin(a)).toFixed(1), '#f59e0b', 3);
    }
    return s + dot(cx, cy, 11, '#fbbf24');
  }

  /* Mục 1: hot | cold skin cross-sections side by side. Hair, sweat gland and capillary sit at the same heights in both columns. */
  function skinColumn(hot) {
    var x0 = hot ? 12 : 206, cx = x0 + 91, c = hot ? HEAT : COLD, s = '';
    s += '<g class="col" data-env="' + (hot ? 'hot' : 'cold') + '">';
    s += '<rect x="' + x0 + '" y="8" width="182" height="258" rx="12" fill="#fff" stroke="' + c + '" stroke-width="2.5"/>';
    s += '<path d="M' + (x0 + 1.25) + ',60 L' + (x0 + 1.25) + ',20 Q' + (x0 + 1.25) + ',9.25 ' + (x0 + 12) + ',9.25 L' + (x0 + 170) + ',9.25 Q' + (x0 + 180.75) + ',9.25 ' + (x0 + 180.75) + ',20 L' + (x0 + 180.75) + ',60 Z" fill="' + (hot ? '#ffedd5' : '#dbeafe') + '"/>';
    s += lab(cx, 32, hot ? 'Trời nóng (38 °C)' : 'Trời lạnh (10 °C)', hot ? 'Hot (38 °C)' : 'Cold (10 °C)', c, 18);
    /* skin: epidermis 98..108, dermis 108..156 */
    s += '<rect x="' + (x0 + 8) + '" y="98" width="166" height="10" fill="' + EPI + '" stroke="' + EPI_EDGE + '" stroke-width="1.5"/>';
    s += '<rect x="' + (x0 + 8) + '" y="108" width="166" height="48" fill="' + DERM + '" stroke="' + DERM_EDGE + '" stroke-width="1.5"/>';
    /* capillary loop (y ~ 140): thick = dilated, thin = constricted */
    s += path('M' + (x0 + 24) + ',154 L' + (x0 + 24) + ',134 Q' + (x0 + 24) + ',118 ' + (x0 + 44) + ',118 Q' + (x0 + 64) + ',118 ' + (x0 + 64) + ',134 L' + (x0 + 64) + ',154', BLOOD, hot ? 9 : 3.5, ' class="capillary" data-state="' + (hot ? 'dilated' : 'constricted') + '"');
    /* hair (y ~ 72 at the tip): leaning when the hair muscle relaxes, upright with a goosebump when it contracts */
    s += '<ellipse cx="' + (x0 + 104) + '" cy="146" rx="6" ry="9" fill="#fde68a" stroke="' + HAIR + '" stroke-width="1.5"/>';
    if (hot) s += path('M' + (x0 + 104) + ',146 Q' + (x0 + 108) + ',104 ' + (x0 + 136) + ',70', HAIR, 4, ' class="hair" data-state="relaxed"');
    else {
      s += '<path class="goosebump" d="M' + (x0 + 88) + ',98 Q' + (x0 + 104) + ',84 ' + (x0 + 120) + ',98 Z" fill="' + EPI + '" stroke="' + EPI_EDGE + '" stroke-width="1.5"/>';
      s += path('M' + (x0 + 104) + ',146 L' + (x0 + 104) + ',66', HAIR, 4, ' class="hair" data-state="upright"');
    }
    /* sweat gland (y ~ 140) and duct to the surface */
    var gland = hot ? SWEAT : '#94a3b8';
    s += path('M' + (x0 + 152) + ',134 L' + (x0 + 152) + ',98', gland, 3);
    s += '<circle class="gland" cx="' + (x0 + 152) + '" cy="142" r="9" fill="' + (hot ? '#dbeafe' : '#f1f5f9') + '" stroke="' + gland + '" stroke-width="2.5"/>';
    if (hot) [[146, 90], [158, 84], [152, 74]].forEach(function (p) { s += dot(x0 + p[0], p[1], 4.5, SWEAT, 'sweat-drop'); });
    /* heat leaving the skin: 3 thick arrows vs 1 thin arrow */
    if (hot) [30, 44, 58].forEach(function (dx) { s += '<g class="heat-out">' + arrow(x0 + dx, 94, x0 + dx, 64, HEAT, 5) + '</g>'; });
    else s += '<g class="heat-out">' + arrow(x0 + 44, 94, x0 + 44, 76, COLD, 2.5) + '</g>';
    /* the vessel label is two Vietnamese lines (one line does not fit the 182 px column at size 18), English below */
    var v = hot ? ['Mạch dãn,', 'đổ mồ hôi'] : ['Mạch co,', 'nổi da gà'];
    s += '<g class="bi-svg"><text class="vi" x="' + cx + '" text-anchor="middle" fill="' + INK + '" font-weight="700" y="174" font-size="18">' + v[0] + '</text>' +
      '<text class="vi" x="' + cx + '" text-anchor="middle" fill="' + INK + '" font-weight="700" y="194" font-size="18">' + v[1] + '</text>' +
      '<text class="en" x="' + cx + '" text-anchor="middle" fill="' + INK + '" font-weight="700" y="213" font-size="14">' + (hot ? 'Wide, sweat' : 'Narrow, goosebumps') + '</text></g>';
    s += lab(cx, 240, hot ? 'Toả nhiều nhiệt' : 'Giữ nhiệt', hot ? 'More heat out' : 'Save heat', c, 18);
    return s + '</g>';
  }
  var picHotCold = pic(skinColumn(true) + skinColumn(false), 274);

  /* Mục 2: two days at 33 °C, dry air vs damp air full of water vapour */
  function dayPanel(damp) {
    var x0 = damp ? 208 : 14, cx = x0 + 89, c = damp ? HEAT : TEAL, s = '';
    s += '<g class="day" data-air="' + (damp ? 'damp' : 'dry') + '">';
    s += '<rect x="' + x0 + '" y="8" width="178" height="206" rx="12" fill="' + (damp ? '#fff7ed' : '#f0fdfa') + '" stroke="' + c + '" stroke-width="2.5"/>';
    s += sun(x0 + 34, 34) + lab(x0 + 62, 41, '33 °C', '33 °C', HEAT, 18, 'start');
    s += lab(cx, 78, damp ? 'Nhiều hơi nước' : 'Khô', damp ? 'Damp air' : 'Dry', c, 18);
    /* water vapour: 3 rows of dots, leaving a clear lane round the one slow evaporation arrow at x0 + 90 */
    if (damp) for (var r = 0; r < 3; r++) for (var k = 0; k < 8; k++) {
      var vx = x0 + 14 + k * 20 + (r % 2) * 10;
      if (Math.abs(vx - (x0 + 90)) > 9) s += dot(vx, 106 + r * 11, 3.5, '#7dd3fc', 'vapour');
    }
    s += '<rect x="' + (x0 + 10) + '" y="150" width="158" height="12" rx="3" fill="' + EPI + '" stroke="' + EPI_EDGE + '" stroke-width="1.5"/>';
    if (damp) {
      [36, 72, 108, 144].forEach(function (dx) { s += dot(x0 + dx, 143, 7, SWEAT, 'sweat-drop'); });
      s += waveUp(x0 + 90, 136, 112, HEAT, 3, 'evap', true);
    } else {
      [60, 120].forEach(function (dx) { s += dot(x0 + dx, 146, 4, SWEAT, 'sweat-drop'); });
      [40, 90, 140].forEach(function (dx) { s += waveUp(x0 + dx, 142, 104, HEAT, 4, 'evap'); });
    }
    s += lab(cx, 188, damp ? 'Bay hơi chậm' : 'Bay hơi nhanh', damp ? 'Slow evaporation' : 'Fast evaporation', INK, 18);
    return s + '</g>';
  }
  var picHumid = pic(dayPanel(false) + dayPanel(true), 222);

  /* Mục 3: a desk fan blows the damp air off sweaty skin */
  var fanBlades = [0, 120, 240].map(function (a) {
    return '<ellipse cx="64" cy="84" rx="9" ry="16" fill="#93c5fd" stroke="' + SWEAT + '" stroke-width="1.5" transform="rotate(' + a + ' 64 100)"/>';
  }).join('');
  var picFan = pic(
    lab(64, 30, 'Gió quạt', 'Fan breeze', SWEAT, 18) +
    '<circle cx="64" cy="100" r="34" fill="#eff6ff" stroke="' + SWEAT + '" stroke-width="3"/>' + fanBlades + dot(64, 100, 6, SWEAT) +
    path('M64,134 L64,168', SWEAT, 5) + '<rect x="36" y="168" width="56" height="10" rx="4" fill="' + SWEAT + '"/>' +
    [84, 108, 132].map(function (y) { return waveRight(112, 250, y, SKY, 3.5, 'wind'); }).join('') +
    lab(300, 30, 'Hơi nước bị thổi đi', 'Vapour blown away', SKY, 18) +
    '<rect x="258" y="150" width="122" height="16" rx="4" fill="' + EPI + '" stroke="' + EPI_EDGE + '" stroke-width="1.5"/>' +
    [278, 302, 326].map(function (x) { return dot(x, 144, 5, SWEAT, 'sweat-drop'); }).join('') +
    path('M300,136 Q314,98 338,96', SKY, 3) + arrow(330, 96, 338, 96, SKY, 3) +
    '<g class="vapour-cloud">' + dot(352, 92, 10, '#bae6fd') + dot(367, 86, 12, '#bae6fd') + dot(379, 96, 8, '#bae6fd') + dot(363, 100, 9, '#bae6fd') + '</g>' +
    '<g class="heat-out">' + arrow(272, 136, 272, 86, HEAT, 5) + '</g>' +
    lab(290, 196, 'Mồ hôi bay hơi nhanh', 'Faster evaporation', INK, 18), 226);

  /* Mục 4: two pieces of evidence lead to the corrected model of sweating */
  var picSweatModel = pic(
    box(14, 10, 180, 88, COLD, '#eff6ff') + lab(104, 34, 'Mồ hôi ấm ~37 °C', 'Sweat ~37 °C', COLD, 18) +
    '<path class="sweat-drop" d="M74,64 Q62,80 66,86 Q74,96 82,86 Q86,80 74,64 Z" fill="' + SWEAT + '"/>' +
    '<rect x="128" y="62" width="10" height="24" rx="5" fill="#fff" stroke="' + INK + '" stroke-width="1.5"/>' + '<rect x="130.5" y="70" width="5" height="18" fill="' + BLOOD + '"/>' + dot(133, 89, 7, BLOOD) +
    box(206, 10, 180, 88, HEAT, '#fff7ed') + lab(296, 34, 'Ngày ẩm: vẫn nóng', 'Damp day: still hot', HEAT, 18) +
    [[226, 66], [242, 78], [226, 88], [258, 66], [258, 90]].map(function (p) { return dot(p[0], p[1], 3, '#7dd3fc', 'vapour'); }).join('') +
    [[278, 72], [292, 84], [306, 72]].map(function (p) { return dot(p[0], p[1], 5, SWEAT, 'sweat-drop'); }).join('') +
    '<circle cx="350" cy="78" r="15" fill="#fca5a5" stroke="' + BLOOD + '" stroke-width="2"/>' + dot(344, 74, 2, INK) + dot(356, 74, 2, INK) + path('M344,86 Q350,82 356,86', INK, 2) +
    arrow(200, 104, 200, 128, GREEN, 5) +
    box(24, 134, 352, 76, GREEN, '#dcfce7') +
    waveUp(52, 196, 148, HEAT, 4, 'evap') + waveUp(348, 196, 148, HEAT, 4, 'evap') +
    lab(200, 168, 'Bay hơi mới mang nhiệt đi', 'Evaporation removes heat', GREEN, 18), 220);

  var mapPic = pic(
    box(16, 16, 368, 56, HEAT, '#ffedd5') + lab(200, 50, 'DA VÀ ĐIỀU HOÀ THÂN NHIỆT', 'SKIN & THERMOREGULATION', HEAT, 20) +
    box(16, 88, 176, 114, TEAL, '#ccfbf1') + lab(104, 126, '3 lớp của da', '3 skin layers', TEAL, 18) + lab(104, 166, 'Biểu bì, bì, mỡ', 'Epidermis, dermis, fat', INK, 18) +
    box(208, 88, 176, 114, COLD, '#dbeafe') + lab(296, 126, 'Thân nhiệt ~37 °C', 'Body ~37 °C', COLD, 18) + lab(296, 166, 'Nóng dãn, lạnh co', 'Hot dilate, cold narrow', INK, 18) +
    box(16, 218, 368, 88, GREEN, '#dcfce7') + lab(200, 254, 'Giữ da sạch (diệt ~85% vi khuẩn)', 'Keep skin clean (~85% bacteria killed)', GREEN, 18) + lab(200, 286, 'Chống nắng nóng, giữ ấm đúng cách', 'Guard against heat and cold safely', INK, 18), 324);

  KL.registerLesson({
    id: 'b8-skin-temperature',
    version: 4,
    minutes: 30,
    summary: q('Nhận biết cấu tạo 3 lớp và vai trò của da; giải thích cơ chế đổ mồ hôi, co dãn mạch máu và run cơ khi nóng hoặc lạnh.',
      'Learn the 3 skin layers and their roles, and explain sweating, vessel responses and shivering in hot or cold weather.'),

    terms: [
      { vi: 'lớp biểu bì', en: 'epidermis', note: q('lớp ngoài cùng gồm tầng sừng chắn vi khuẩn và tầng tế bào sống tái tạo da', 'outer layer with protective horny layer and living renewing cells') },
      { vi: 'lớp bì', en: 'dermis', note: q('lớp giữa chứa mạch máu, tuyến mồ hôi, tuyến nhờn, cơ chân lông và thụ quan', 'middle layer holding vessels, sweat/oil glands, hair muscles and receptors') },
      { vi: 'lớp mỡ dưới da', en: 'subcutaneous fat', note: q('lớp trong cùng giúp cách nhiệt giữ ấm và đệm va đập', 'innermost layer that insulates heat and cushions impacts') },
      { vi: 'thân nhiệt', en: 'body temperature', note: q('nhiệt độ cơ thể người bình thường khoảng 37 °C, dao động không quá 0,5 °C', 'normal human body temperature around 37 °C, varying under 0.5 °C') },
      { vi: 'điều hoà thân nhiệt', en: 'thermoregulation', note: q('cơ chế giữ thân nhiệt ổn định do hệ thần kinh chủ đạo và da thực hiện chính', 'keeping body temperature steady, led by nerves and carried out mainly by skin') }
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
        scenario: q('Dù ngoài trời mùa đông xuống 12 °C hay mùa hè nắng gắt 38 °C, nhiệt độ bên trong cơ thể người khoẻ mạnh vẫn ổn định quanh 37 °C.',
          'Whether winter air drops to 12 °C or summer heat climbs to 38 °C, a healthy human body stays steady near 37 °C.'),
        figure: { svg: picHot, alt: q('Khi trời nóng, mao mạch dưới da dãn rộng và tuyến mồ hôi tiết mồ hôi để tăng toả nhiệt.', 'In hot weather, skin capillaries widen and sweat glands release sweat to boost heat loss.') },
        prompt: q('Cơ quan nào đóng vai trò quan trọng nhất trong việc toả nhiệt và giữ nhiệt cho cơ thể?', 'Which organ plays the largest role in releasing or conserving body heat?'),
        options: [
          { text: q('Làn da dưới sự điều khiển của hệ thần kinh', 'The skin, directed by the nervous system') },
          { text: q('Dạ dày và ruột non của hệ tiêu hoá', 'The stomach and small intestine') },
          { text: q('Bóng đái (bàng quang) của hệ bài tiết', 'The bladder of the urinary system') },
          { text: q('Các xương dài ở tay và chân', 'The long bones in the arms and legs') }
        ],
        answer: 0,
        reveal: q('Da giữ vai trò quan trọng nhất trong điều hoà thân nhiệt nhờ mao mạch dưới da, tuyến mồ hôi và cơ chân lông, tất cả đều là phản xạ do hệ thần kinh chỉ huy.',
          'Skin plays the key role in thermoregulation via capillaries, sweat glands and hair muscles—all controlled as reflexes by the nervous system.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('Con làm lần lượt ba phần của mô hình: dự đoán rồi thử da khi trời nóng và trời lạnh, xem cấu tạo 3 lớp da và so sánh khả năng diệt vi khuẩn của da sạch với da bẩn.',
          'Work through all three tabs: predict and test skin in hot vs cold air, inspect the 3 skin layers, and compare clean vs dirty skin.'),
        widget: 'b8-skin-temperature/thermo-lab',
        tasks: [
          { id: 'predict', auto: true, text: q('Ở phần **1. Trời nóng và lạnh**, con chọn dự đoán trước về mao mạch dưới da khi trời nóng.', 'In **1. Hot and cold**, predict first how skin capillaries react to heat.') },
          { id: 'thermo', auto: true, text: q('Bấm thử cả **Trời nóng (38 °C)** và **Trời lạnh (10 °C)** để so sánh.', 'Test both **Hot (38 °C)** and **Cold (10 °C)** modes to compare.') },
          { id: 'layers', auto: true, text: q('Ở phần **2. 3 lớp của da**, con bấm xem đủ cả 3 lớp từ ngoài vào trong.', 'In **2. 3 skin layers**, inspect all 3 layers from outside in.') },
          { id: 'care', auto: true, text: q('Ở phần **3. Giữ da sạch**, con so sánh tỉ lệ diệt vi khuẩn của da sạch và da bẩn.', 'In **3. Clean skin**, compare bacteria killed by clean vs dirty skin.') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: q('Da bao bọc toàn bộ cơ thể với 4 vai trò chính: **bảo vệ** (chống va đập, vi khuẩn, mất nước), **điều hoà thân nhiệt**, **nhận biết kích thích** và **bài tiết** mồ hôi.',
            'Skin covers the whole body with 4 main roles: **protection** (impacts, microbes, water loss), **thermoregulation**, **sensing stimuli** and **excreting** sweat.') },
          { type: 'chain', title: q('Cấu tạo 3 lớp của da từ ngoài vào trong', 'Three layers of skin from outside in'), items: [
            { svg: picLayers, alt: q('Ba lớp của da: lớp biểu bì ở ngoài, lớp bì ở giữa và lớp mỡ dưới da ở trong cùng.', 'Three layers of skin: outer epidermis, middle dermis and inner fat layer.'),
              text: q('**Lớp biểu bì** ở ngoài chắn vi khuẩn; **lớp bì** chứa mạch máu, tuyến mồ hôi, thụ quan.', 'Outer **epidermis** blocks microbes; **dermis** holds blood vessels, sweat glands and receptors.') },
            { svg: picClean, alt: q('Lớp mỡ dưới da cách nhiệt và da sạch giúp diệt khoảng 85 phần trăm vi khuẩn.', 'Subcutaneous fat insulates heat and clean skin kills about 85 percent of bacteria.'),
              text: q('**Lớp mỡ dưới da** cách nhiệt giữ ấm và làm lớp đệm giảm va đập cơ học.', '**Subcutaneous fat** insulates body heat and cushions mechanical impacts.') }
          ] },
          { type: 'check', question: { id: 'b8-st-c1', type: 'mcq', kind: 'explain',
            prompt: q('Tuyến mồ hôi, mạch máu nhỏ và các thụ quan cảm giác nằm tập trung ở lớp nào của da?', 'Which skin layer holds sweat glands, small blood vessels and sensory receptors?'),
            options: [
              { text: q('Tầng sừng ngoài cùng của lớp biểu bì', 'The outer dead horny layer of the epidermis'), feedback: q('Tầng sừng gồm các tế bào chết xếp sát nhau để bảo vệ, không có mạch máu.', 'The horny layer consists of dead protective cells with no blood vessels.') },
              { text: q('Lớp bì nằm ở giữa của da', 'The middle dermis layer of the skin'), correct: true, feedback: q('Đúng rồi. Lớp bì chứa mạch máu, dây thần kinh, thụ quan, tuyến mồ hôi và cơ chân lông.', 'Right. The dermis houses vessels, nerves, receptors, sweat glands and hair muscles.') },
              { text: q('Lớp mỡ dưới da nằm sâu bên trong', 'The deep subcutaneous fat layer underneath'), feedback: q('Lớp mỡ dưới da chủ yếu chứa tế bào mỡ để cách nhiệt và giảm va đập.', 'Subcutaneous fat mainly holds fat cells for insulation and cushioning.') }
            ],
            explain: q('Lớp bì là nơi tập trung mạch máu, dây thần kinh, thụ quan, tuyến mồ hôi, tuyến nhờn và cơ co chân lông.', 'The dermis contains blood vessels, nerves, receptors, sweat and oil glands, and hair muscles.') } },
          { type: 'chain', title: q('Cơ chế điều hoà thân nhiệt khi nóng và khi lạnh', 'Thermoregulation in hot and cold weather'), items: [
            { svg: picHot, alt: q('Trời nóng: mao mạch dãn, cơ chân lông dãn, tiết mồ hôi làm tăng toả nhiệt.', 'Hot: capillaries widen, hair relaxes and sweat evaporates to increase heat loss.'),
              text: q('**Trời nóng**: mao mạch dưới da **dãn**, **đổ mồ hôi** bay hơi mang nhiệt ra ngoài → **tăng toả nhiệt**.', '**Hot**: skin capillaries **widen** and **sweat** evaporates, carrying heat out → **more heat loss**.') },
            { svg: picCold, alt: q('Trời lạnh: mao mạch co, cơ chân lông co nổi da gà, không tiết mồ hôi và run cơ sinh nhiệt.', 'Cold: capillaries narrow, goosebumps form, no sweat and shivering generates heat.'),
              text: q('**Trời lạnh**: mao mạch **co**, nổi da gà → **giảm toả nhiệt**; lạnh quá sẽ **run cơ** để **tăng sinh nhiệt**.', '**Cold**: capillaries **narrow** and goosebumps form → **less heat loss**; **shivering** adds heat.') }
          ] },
          { type: 'figure', id: 'b8-st-hot-cold-compare', svg: picHotCold,
            alt: q('Mặt cắt da đặt cạnh nhau: bên trái trời nóng 38 °C mạch dãn, đổ mồ hôi, toả nhiều nhiệt; bên phải trời lạnh 10 °C mạch co, nổi da gà, giữ nhiệt.',
              'Side-by-side skin cross-sections: left hot 38 °C with wide vessels, sweat and high heat loss; right cold 10 °C with narrow vessels, goosebumps and heat saved.'),
            caption: q('Trời nóng: mạch dãn, tiết mồ hôi tăng toả nhiệt. Trời lạnh: mạch co, nổi da gà, không tiết mồ hôi giữ nhiệt.',
              'In heat, vessels widen and sweat increases heat loss. In cold, vessels narrow, goosebumps form and sweating stops to save heat.') },
          { type: 'callout', kind: 'myth', text: q('**"Đổ mồ hôi mát là vì nước mồ hôi lạnh như nước đá."** Không đúng. Mồ hôi mới tiết ra ấm gần bằng thân nhiệt; nó làm mát cơ thể là nhờ **bay hơi** trên da và mang theo nhiệt ra ngoài.',
            '**"Sweat cools us because it comes out ice-cold."** Not true. Fresh sweat is near body temperature; cooling happens because **evaporation** absorbs heat from the skin.') },
          { type: 'check', question: { id: 'b8-st-c2', type: 'mcq', kind: 'explain',
            prompt: q('Vì sao đổ mồ hôi lại giúp làm mát cơ thể khi trời nắng nóng hoặc khi chạy bộ?', 'Why does sweating cool the body on a hot day or during a run?'),
            options: [
              { text: q('Vì mồ hôi mới tiết ra có nhiệt độ lạnh như nước đá', 'Because fresh sweat leaves the gland as cold as ice water'), feedback: q('Mồ hôi mới tiết ra ấm gần bằng thân nhiệt, không lạnh như nước đá.', 'Fresh sweat starts near body temperature, not ice-cold.') },
              { text: q('Vì mồ hôi bay hơi trên da sẽ mang theo nhiệt ra ngoài', 'Because evaporating sweat carries heat away from the skin'), correct: true, feedback: q('Chính xác. Quá trình bay hơi của mồ hôi thu nhiệt từ bề mặt da giúp hạ nhiệt cơ thể.', 'Exactly. Evaporating sweat absorbs heat from the skin surface and cools you.') },
              { text: q('Vì mồ hôi làm mao mạch dưới da co chặt chặn máu chảy tới', 'Because sweat narrows skin capillaries to block blood flow'), feedback: q('Khi nóng, mao mạch dưới da dãn rộng chứ không co lại.', 'In heat, skin capillaries widen rather than narrow.') }
            ],
            explain: q('Khi nước trong mồ hôi bay hơi từ bề mặt da, nó mang theo nhiệt lượng ra ngoài giúp làm mát cơ thể.', 'As water in sweat evaporates from the skin, it carries heat away and cools the body.') } },
          { type: 'check', question: { id: 'b8-st-c3-model', type: 'mcq', kind: 'explain',
            figure: { svg: picSweatModel, alt: q('Hai bằng chứng: mồ hôi ấm 37 °C và ngày ẩm nhiều mồ hôi vẫn nóng, dẫn tới kết luận bay hơi mới mang nhiệt đi.',
              'Two pieces of evidence: warm 37 °C sweat and feeling hot on damp days, leading to the model that evaporation removes heat.') },
            prompt: q('Ban đầu nhiều bạn đoán “mồ hôi mát vì nó lạnh”. Thực tế mồ hôi ấm khoảng 37 °C, và ngày ẩm ra nhiều mồ hôi vẫn nóng. Bằng chứng này chỉ ra điều gì?',
              'Many students first guess “sweat cools because it is cold”. Yet sweat is near 37 °C, and heavy sweat on a damp day still feels hot. What does this show?'),
            options: [
              { text: q('Chính quá trình bay hơi của mồ hôi mới mang nhiệt ra ngoài', 'It is sweat evaporating that carries heat away from the skin'), correct: true,
                feedback: q('Hai bằng chứng đều khớp: mồ hôi không lạnh, và chỉ khi bay hơi được nó mới mang nhiệt khỏi da.', 'Both clues fit: sweat is not cold, and it cools your skin only when it can evaporate and carry heat away.') },
              { text: q('Mồ hôi không có tác dụng làm mát cơ thể chút nào cả', 'Sweat does not help cool the body at all'),
                feedback: q('Khi không khí khô thoáng, mồ hôi bay hơi làm mát cơ thể rất rõ. Chỉ ngày quá ẩm nó mới bay hơi kém.', 'In dry air, evaporating sweat cools the body well. It only works poorly when very damp air slows evaporation.') },
              { text: q('Ngày ẩm tuyến mồ hôi tiết ra thứ nước nóng hơn thân nhiệt', 'On damp days sweat glands make water hotter than body temperature'),
                feedback: q('Mồ hôi tiết ra luôn gần bằng thân nhiệt khoảng 37 °C. Ngày ẩm thấy nóng vì mồ hôi khó bay hơi, không phải vì nóng hơn.', 'Sweat always leaves the skin near 37 °C. Damp days feel hotter because sweat evaporates slowly, not because it is hotter.') }
            ],
            explain: q('Bằng chứng bác bỏ dự đoán “mồ hôi lạnh”. Mô hình đúng: mồ hôi ấm khoảng 37 °C, làm mát cơ thể nhờ bay hơi và mang nhiệt đi.',
              'Evidence rules out “cold sweat”. The right model: sweat is near 37 °C and cools you by evaporating and carrying heat away.') } },
          { type: 'chain', title: q('Giữ da sạch và phòng chống nóng, lạnh', 'Keeping skin clean and safe in heat or cold'), items: [
            { svg: picClean, alt: q('Da sạch diệt khoảng 85 phần trăm vi khuẩn.', 'Clean skin kills about 85 percent of bacteria.'),
              text: q('**Da sạch** diệt khoảng **85%** vi khuẩn (da bẩn chỉ **5%**). Tắm rửa sạch giúp giảm mụn trứng cá, hắc lào, lang ben.', '**Clean skin** kills about **85%** of bacteria (dirty skin only **5%**). Washing helps prevent acne and fungal rashes.') },
            { svg: picDirty, alt: q('Da bẩn chỉ diệt khoảng 5 phần trăm vi khuẩn và dễ bít lỗ chân lông.', 'Dirty skin kills only about 5 percent of bacteria and clogs pores.'),
              text: q('Trời nắng đội mũ; trời lạnh giữ ấm ngực, cổ, tay, chân; đang nhiều mồ hôi **không tắm ngay** hay ngồi trước quạt mạnh.', 'Wear a hat in sun; keep chest, neck, hands and feet warm in cold; **do not shower at once** when sweaty.') }
          ] },
          { type: 'callout', kind: 'tip', text: q('Thân nhiệt người bình thường quanh **37 °C** (dao động không quá **0,5 °C**). Dưới 35 °C hoặc trên 38 °C là dấu hiệu nguy hiểm cần chăm sóc y tế kịp thời.',
            'Normal body temperature is near **37 °C** (varying under **0.5 °C**). Below 35 °C or above 38 °C can disrupt organs and needs prompt care.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: mapPic, alt: q('Bản đồ tóm tắt bài Da và điều hoà thân nhiệt.', 'Summary map of Skin and Thermoregulation.'), caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picLayers, alt: q('Ba lớp của da.', 'Three skin layers.'), text: q('Da gồm 3 lớp: biểu bì, bì và mỡ dưới da.', 'Skin has 3 layers: epidermis, dermis and fat.') },
          { svg: picHot, alt: q('Da khi trời nóng.', 'Skin in hot weather.'), text: q('Khi nóng: dãn mạch, đổ mồ hôi để tăng toả nhiệt.', 'When hot: vessels widen and sweat cools skin.') },
          { svg: picCold, alt: q('Da khi trời lạnh.', 'Skin in cold weather.'), text: q('Khi lạnh: co mạch, nổi da gà, run cơ sinh nhiệt.', 'When cold: vessels narrow, goosebumps and shivering warm.') },
          { svg: picClean, alt: q('Giữ da sạch diệt 85% vi khuẩn.', 'Clean skin kills 85% bacteria.'), text: q('Da sạch diệt ~85% vi khuẩn; chống nóng lạnh đúng cách.', 'Clean skin kills ~85% bacteria; guard heat and cold.') }
        ],
        links: [
          { lesson: 'b8-nerves-senses', note: q('Các phản ứng co dãn mạch máu, đổ mồ hôi và run cơ đều là phản xạ do hệ thần kinh giữ vai trò chủ đạo điều khiển.', 'Vessel changes, sweating and shivering are reflexes directed by the nervous system.') }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'b8-st-p1', type: 'order', kind: 'explain',
            prompt: q('Xếp 3 lớp cấu tạo của da theo thứ tự từ ngoài vào trong cơ thể.', 'Order the 3 layers of skin from the outside inward.'),
            items: [
              { text: q('Lớp biểu bì', 'Epidermis') },
              { text: q('Lớp bì', 'Dermis') },
              { text: q('Lớp mỡ dưới da', 'Subcutaneous fat') }
            ],
            wrongFeedback: q('Lớp ngoài cùng tiếp xúc không khí là biểu bì, giữa là lớp bì, sâu nhất ở trong cùng là lớp mỡ dưới da.', 'The outer layer touching air is the epidermis, middle is the dermis, and deepest is subcutaneous fat.'),
            explain: q('Từ ngoài vào trong, da gồm lớp biểu bì, lớp bì và lớp mỡ dưới da.', 'From outside in, skin consists of the epidermis, dermis and subcutaneous fat.') },

          { id: 'b8-st-p2', type: 'mcq', kind: 'explain',
            prompt: q('Vì sao khi chạy bộ ngoài nắng, da mặt và tai của con thường ửng đỏ lên?', 'Why do your face and ears often turn red after running in warm sun?'),
            options: [
              { text: q('Mao mạch dưới da dãn rộng, đưa nhiều máu tới gần bề mặt toả nhiệt', 'Skin capillaries widen, bringing warm blood near the surface to lose heat'), correct: true, feedback: q('Đúng rồi. Dãn mạch giúp đưa nhiều máu ấm tới gần bề mặt da để tăng toả nhiệt nên da ửng đỏ.', 'Right. Dilated capillaries bring more warm blood near the surface to release heat, flushing the skin.') },
              { text: q('Mao mạch dưới da co nhỏ lại khiến máu ngừng chảy hoàn toàn qua mặt', 'Skin capillaries narrow so blood stops flowing through the face'), feedback: q('Khi mạch co, máu qua da ít đi nên da tái nhợt chứ không ửng đỏ.', 'When vessels narrow, less blood flows near the skin so it looks pale, not red.') },
              { text: q('Các tế bào mỡ dưới da dâng lên sát bề mặt để chắn ánh nắng mặt trời', 'Subcutaneous fat cells rise to the surface to block sunlight'), feedback: q('Lớp mỡ nằm cố định dưới lớp bì, không di chuyển lên bề mặt.', 'Subcutaneous fat stays beneath the dermis and does not move upward.') }
            ],
            explain: q('Khi nóng, mao mạch dưới da dãn rộng mang nhiều máu ấm tới sát bề mặt da để tăng toả nhiệt.', 'In heat, skin capillaries dilate to carry warm blood near the surface for faster heat loss.') },

          { id: 'b8-st-p3', type: 'mcq', kind: 'what-if',
            prompt: q('Bộ phản ứng nào của cơ thể xảy ra khi trời rét đậm?', 'Which set of body responses happens in very cold weather?'),
            options: [
              { text: q('Mao mạch dưới da dãn rộng, tăng tiết mồ hôi và cơ chân lông dãn', 'Skin capillaries widen, sweating increases and hair muscles relax'), feedback: q('Dãn mạch và đổ mồ hôi là phản ứng làm mát khi trời nóng.', 'Widening vessels and sweating are cooling responses for heat.') },
              { text: q('Mao mạch co, cơ chân lông co (nổi da gà) và run cơ sinh nhiệt', 'Capillaries narrow, goosebumps form and shivering makes heat'), correct: true, feedback: q('Đúng rồi. Co mạch và nổi da gà giảm mất nhiệt, còn run cơ tăng phân giải chất để sinh nhiệt.', 'Right. Constricted vessels and goosebumps save heat while shivering produces extra heat.') },
              { text: q('Tuyến mồ hôi tăng tiết mồ hôi để tạo lớp nước ấm bao quanh da', 'Sweat glands pour out sweat to form a warm water coat'), feedback: q('Mồ hôi bay hơi sẽ làm cơ thể càng lạnh nhanh hơn.', 'Evaporating sweat cools you faster, so sweating stops in the cold.') }
            ],
            explain: q('Khi trời lạnh, co mạch và co cơ chân lông giảm toả nhiệt, còn phản xạ run cơ tăng sinh nhiệt.', 'In cold weather, vessel constriction and goosebumps reduce heat loss while shivering makes heat.') },

          { id: 'b8-st-p7-humid', type: 'mcq', kind: 'what-if',
            figure: { svg: picHumid, alt: q('Hai ô cùng 33 °C: bên trái không khí khô, mồ hôi bay hơi nhanh; bên phải nhiều hơi nước, mồ hôi đọng trên da và bay hơi chậm.',
              'Two panels at 33 °C: left dry air with fast sweat evaporation; right damp air with sweat staying on skin and evaporating slowly.') },
            prompt: q('Hai ngày đều nóng 33 °C, nhưng một ngày hanh khô, một ngày nồm nhiều hơi nước. Ngày nào con thấy oi bức hơn và vì sao?',
              'Two days are both 33 °C: one is dry and one is very damp with water vapour. Which day feels more stuffy, and why?'),
            options: [
              { text: q('Ngày nồm ẩm, vì mồ hôi khó bay hơi nên ít mang nhiệt đi', 'The damp day, because sweat evaporates slowly and carries less heat away'), correct: true,
                feedback: q('Không khí đã đầy hơi nước nên mồ hôi đọng trên da, khó bay hơi và không mang nhiệt ra ngoài được.', 'The air is already full of water vapour, so sweat stays on the skin and cannot evaporate to remove heat.') },
              { text: q('Ngày hanh khô, vì gió khô làm tuyến mồ hôi ngừng tiết hẳn', 'The dry day, because dry air makes sweat glands stop working'),
                feedback: q('Trời nóng 33 °C tuyến mồ hôi vẫn tiết bình thường. Không khí khô giúp mồ hôi bay hơi nhanh nên thấy dễ chịu hơn.', 'At 33 °C sweat glands still work. Dry air helps sweat evaporate faster, so you feel cooler.') },
              { text: q('Như nhau, vì cả hai ngày nhiệt kế đều chỉ đúng 33 °C', 'Both feel the same, because the thermometer reads 33 °C on both days'),
                feedback: q('Cảm giác nóng còn phụ thuộc mồ hôi có bay hơi nhanh hay không, không chỉ phụ thuộc số độ trên nhiệt kế.', 'How hot you feel also depends on how fast sweat evaporates, not only on the thermometer reading.') }
            ],
            explain: q('Mồ hôi làm mát nhờ bay hơi. Khi không khí đã nhiều hơi nước, mồ hôi bay hơi chậm, nhiệt khó thoát ra nên ta thấy oi bức.',
              'Sweat cools by evaporating. When air already holds lots of water vapour, sweat evaporates slowly, trapping heat and feeling stuffy.') },

          { id: 'b8-st-p4', type: 'mcq', kind: 'explain',
            prompt: q('Lớp nào của da đóng vai trò cách nhiệt giữ ấm và làm lớp đệm giảm chấn động khi va đập?', 'Which layer of skin insulates body heat and cushions mechanical impacts?'),
            options: [
              { text: q('Lớp mỡ dưới da ở trong cùng', 'The innermost subcutaneous fat layer'), correct: true, feedback: q('Đúng rồi. Lớp mỡ dưới da cách nhiệt chống rét và đệm giảm lực va đập.', 'Right. Subcutaneous fat insulates against cold and cushions impacts.') },
              { text: q('Tầng sừng mỏng ở ngoài cùng lớp biểu bì', 'The thin outer horny layer of the epidermis'), feedback: q('Tầng sừng chắn vi khuẩn và chống thấm, nhưng quá mỏng để đệm va đập hay cách nhiệt sâu.', 'The horny layer blocks microbes and water but is too thin to cushion impacts.') },
              { text: q('Các tuyến mồ hôi nhỏ nằm trong lớp bì', 'The small sweat glands in the dermis'), feedback: q('Tuyến mồ hôi bài tiết mồ hôi để toả nhiệt, không làm lớp đệm va đập.', 'Sweat glands secrete sweat for cooling, not cushioning.') }
            ],
            explain: q('Lớp mỡ dưới da tích trữ tế bào mỡ giúp cách nhiệt và làm lớp đệm bảo vệ cơ quan bên dưới.', 'Subcutaneous fat stores fat cells that insulate and cushion underlying tissues.') },

          { id: 'b8-st-p5', type: 'mcq', kind: 'find-error',
            prompt: q('Vì sao da mặt không rửa sạch dễ bị mụn trứng cá hơn da sạch?', 'Why is unwashed facial skin more likely to develop acne than clean skin?'),
            options: [
              { text: q('Tế bào chết, bụi bẩn và chất nhờn bít tắc nang lông làm vi khuẩn phát triển', 'Dead cells, dirt and oil clog follicles so bacteria multiply'), correct: true, feedback: q('Đúng rồi. Nang lông bị bít tắc cùng vi khuẩn phát triển sẽ gây viêm và tạo mụn trứng cá.', 'Right. Plugged follicles let bacteria multiply and cause acne.') },
              { text: q('Rửa mặt làm mất hoàn toàn lớp mỡ dưới da nên mụn không còn chỗ mọc', 'Washing removes all subcutaneous fat so pimples have no room'), feedback: q('Rửa mặt chỉ làm sạch bề mặt biểu bì, không làm mất lớp mỡ dưới da.', 'Washing only cleans the surface epidermis, never removing subcutaneous fat.') },
              { text: q('Da bẩn tự động ngừng tiết hoàn toàn chất nhờn trong suốt cả tuần', 'Dirty skin automatically stops making oil for a whole week'), feedback: q('Da bẩn vẫn tiết chất nhờn; chính chất nhờn bị kẹt lại mới gây bít tắc nang lông.', 'Dirty skin still makes oil; trapped oil is what clogs follicles.') }
            ],
            explain: q('Tế bào chết, chất nhờn và bụi bẩn gây bít tắc nang lông tạo điều kiện cho vi khuẩn phát triển thành mụn.', 'Dead cells, oil and dirt clog follicles, encouraging bacterial growth and acne.') },

          { id: 'b8-st-p6', type: 'mcq', kind: 'real-world',
            prompt: q('Trong y học hiện đại, kỹ thuật ghép da được ứng dụng chủ yếu để cứu chữa trường hợp nào?', 'In modern medicine, skin grafting is mainly used to treat which condition?'),
            options: [
              { text: q('Người bị tổn thương da nặng do bỏng sâu hoặc nhiễm trùng da', 'Patients with severe skin damage from deep burns or infections'), correct: true, feedback: q('Đúng rồi. Ghép da chuyển vùng da lành tới nơi tổn thương nặng giúp che phủ vết thương và cứu chữa người bỏng.', 'Right. Skin grafting moves healthy skin onto severe burns or infections to restore protection.') },
              { text: q('Người bị cận thị nhẹ cần chỉnh ảnh rơi đúng lên màng lưới mắt', 'People with mild myopia needing images focused on the retina'), feedback: q('Cận thị khắc phục bằng kính phân kì, không liên quan đến ghép da.', 'Myopia is corrected with concave lenses, not skin grafting.') },
              { text: q('Người bị sỏi thận cần làm loãng muối khoáng trong nước tiểu', 'People with kidney stones needing more dilute urine'), feedback: q('Sỏi thận thuộc hệ bài tiết, không điều trị bằng ghép da.', 'Kidney stones belong to the urinary system, not skin grafting.') }
            ],
            explain: q('Ghép da giúp phục hồi hàng rào bảo vệ da cho người bị bỏng nặng hoặc nhiễm trùng da diện rộng.', 'Skin grafting restores the skin barrier for people with severe burns or wide skin infections.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Con vận dụng cơ chế điều hoà thân nhiệt để xử lí các tình huống nóng, lạnh thường gặp hằng ngày.',
          'Apply thermoregulation to handle everyday hot and cold weather situations safely.'),
        figure: { svg: picCold, alt: q('Phản ứng của da khi trời lạnh.', 'Skin response in cold weather.') },
        questions: [
          { id: 'b8-st-a1', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu thân nhiệt của một người tăng lên trên 38 °C hoặc tụt xuống dưới 35 °C kéo dài, điều gì có thể xảy ra?', 'If a person\'s body temperature stays above 38 °C or drops below 35 °C, what can happen?'),
            options: [
              { text: q('Các quá trình sống vẫn diễn ra bình thường vì thân nhiệt không quan trọng', 'Life processes stay normal because body temperature does not matter'), feedback: q('Các hoạt động sống của tế bào cần thân nhiệt ổn định quanh 37 °C.', 'Cell processes depend on body temperature staying near 37 °C.') },
              { text: q('Tim, hệ thần kinh và các cơ quan khác có thể bị rối loạn nguy hiểm', 'The heart, nervous system and other organs can malfunction dangerously'), correct: true, feedback: q('Đúng rồi. Sốt cao, say nắng hay hạ thân nhiệt đều làm rối loạn tim và hệ thần kinh.', 'Right. High fever, heatstroke or hypothermia disrupt heart and nervous functions.') },
              { text: q('Lớp biểu bì lập tức dày gấp mười lần để khoá chặt nhiệt bên trong', 'The epidermis instantly thickens tenfold to lock heat inside'), feedback: q('Lớp biểu bì không thể dày gấp mười lần ngay lập tức.', 'The epidermis cannot thicken tenfold on demand.') }
            ],
            explain: q('Duy trì thân nhiệt quanh 37 °C giúp quá trình sống diễn ra bình thường; dưới 35 °C hay trên 38 °C đều gây rối loạn cơ quan.', 'Keeping temperature near 37 °C supports life; below 35 °C or above 38 °C disrupts organs.') },

          { id: 'b8-st-a2', type: 'mcq', kind: 'connect',
            figure: { svg: picNerveSkin, alt: q('Sơ đồ phản xạ điều hoà thân nhiệt: thụ quan ở da báo về não bộ để ra lệnh co dãn mạch máu, đổ mồ hôi hoặc run cơ.', 'Thermoregulation reflex diagram: skin receptors signal the brain to command vessels, sweat or shivering.') },
            prompt: q('Dựa vào sơ đồ trên (kết nối bài Hệ thần kinh), vì sao hệ thần kinh giữ vai trò chủ đạo trong điều hoà thân nhiệt?', 'From the diagram above (connecting the Nervous System), why does the nervous system lead thermoregulation?'),
            options: [
              { text: q('Não nhận tin từ thụ quan ở da rồi lệnh co dãn mạch, đổ mồ hôi, run cơ', 'The brain reads skin receptors and commands vessel, sweat and shiver reflexes'), correct: true, feedback: q('Đúng rồi. Tất cả các phản ứng điều hoà thân nhiệt của da và cơ đều là phản xạ do não bộ chỉ huy.', 'Right. Skin and muscle thermoregulation responses are reflexes led by the brain.') },
              { text: q('Dây thần kinh tự tiết ra mồ hôi thay cho tuyến mồ hôi mỗi khi trời nóng', 'Nerves secrete sweat themselves instead of sweat glands in hot weather'), feedback: q('Tuyến mồ hôi mới tiết mồ hôi; hệ thần kinh phát lệnh điều khiển tuyến đó.', 'Sweat glands secrete sweat; nerves send the command.') },
              { text: q('Não nằm ngay trong lớp biểu bì của da nên trực tiếp toả nhiệt ra ngoài', 'The brain sits inside the epidermis and radiates heat straight out'), feedback: q('Não nằm trong hộp sọ và liên lạc với da qua dây thần kinh.', 'The brain sits inside the skull and communicates with skin via nerves.') }
            ],
            explain: q('Co dãn mạch máu, tăng giảm mồ hôi và run cơ đều là phản xạ do hệ thần kinh điều khiển.', 'Vessel changes, sweating and shivering are all reflexes directed by the nervous system.') },

          { id: 'b8-st-a3', type: 'mcq', kind: 'real-world',
            prompt: q('Sau khi đá bóng về người đầm đìa mồ hôi, cách xử lí nào an toàn nhất cho sức khoẻ?', 'Right after playing football drenched in sweat, which action is safest?'),
            options: [
              { text: q('Tắm nước lạnh ngay lập tức hoặc ngồi sát trước quạt gió mạnh cho mau mát', 'Take a cold shower immediately or sit right in front of a strong fan'), feedback: q('Khi lỗ chân lông đang mở và mạch đang dãn, gặp lạnh đột ngột rất dễ gây cảm lạnh.', 'Cold water or strong wind while pores are open and vessels dilated can trigger sudden chills.') },
              { text: q('Nghỉ nơi thoáng mát, lau khô mồ hôi rồi đợi hạ nhiệt mới tắm', 'Rest in shade, dry sweat and wait to cool down before showering'), correct: true, feedback: q('Đúng rồi. Nghỉ mát và lau mồ hôi giúp mạch máu trở về bình thường, tránh sốc nhiệt hay cảm lạnh.', 'Right. Resting and drying sweat lets vessels return to normal safely.') },
              { text: q('Mặc thêm áo khoác dày kín mít để ngăn mồ hôi bay hơi ra ngoài', 'Put on a thick winter coat to stop sweat from evaporating'), feedback: q('Ngăn mồ hôi bay hơi khiến cơ thể tích nhiệt và dễ bị say nóng.', 'Blocking sweat evaporation traps heat and risks heatstroke.') }
            ],
            explain: q('Không tắm ngay hay ngồi trước gió mạnh khi đang nhiều mồ hôi; hãy nghỉ thoáng mát, lau khô và uống nước từng ngụm.', 'Avoid immediate showers or strong wind when drenched in sweat; rest in shade, dry off and sip water.') },

          { id: 'b8-st-a5-fan', type: 'mcq', kind: 'real-world',
            figure: { svg: picFan, alt: q('Quạt bàn thổi gió qua bề mặt da, đẩy lớp hơi nước đi để mồ hôi bay hơi nhanh hơn.', 'A fan blows air across skin, sweeping water vapour away so sweat evaporates faster.') },
            prompt: q('Quạt điện không làm lạnh không khí trong phòng, nhưng khi con ngồi trước quạt lại thấy mát hơn hẳn. Vì sao?',
              'An electric fan does not cool the room air, yet sitting in front of it feels much cooler. Why?'),
            options: [
              { text: q('Gió thổi bay lớp hơi nước sát da, giúp mồ hôi bay hơi nhanh', 'Moving air blows away damp air near skin so sweat evaporates faster'), correct: true,
                feedback: q('Gió đưa không khí ẩm sát da đi, thay bằng không khí thoáng hơn nên mồ hôi bay hơi nhanh và mang nhiều nhiệt đi.', 'Moving air sweeps away the damp layer near your skin so sweat evaporates faster and carries more heat away.') },
              { text: q('Cánh quạt quay nhanh làm không khí trong phòng hạ xuống 20 °C', 'The spinning blades cool the air in the room down to 20 °C'),
                feedback: q('Quạt chỉ đẩy không khí chuyển động thành gió, không có bộ phận làm lạnh như máy điều hoà.', 'A fan only pushes air to make a breeze; it has no cooling unit like an air conditioner.') },
              { text: q('Gió quạt làm mao mạch dưới da co chặt lại ngay lập tức', 'The fan breeze makes skin capillaries shut tight right away'),
                feedback: q('Co mạch là cách giữ nhiệt khi lạnh. Ngồi quạt thấy mát là nhờ tăng tốc độ bay hơi mồ hôi và toả nhiệt.', 'Narrowing vessels saves heat in cold air. A fan cools you by speeding up sweat evaporation and heat loss.') }
            ],
            explain: q('Gió quạt thổi đi lớp không khí ẩm nóng sát bề mặt da, giúp mồ hôi bay hơi nhanh hơn và tăng toả nhiệt khỏi cơ thể.',
              'The breeze sweeps away warm, damp air near the skin, speeding up sweat evaporation and heat loss from the body.') },

          { id: 'b8-st-a4', type: 'mcq', kind: 'real-world',
            prompt: q('Vào ngày mùa đông gió lạnh, để giữ thân nhiệt ổn định con nên ưu tiên cách nào?', 'On a cold windy winter day, how should you best keep your body temperature steady?'),
            options: [
              { text: q('Mặc đủ ấm, đặc biệt giữ ấm vùng ngực, cổ, bàn chân và bàn tay', 'Dress warmly, especially keeping chest, neck, feet and hands warm'), correct: true, feedback: q('Đúng rồi. Giữ ấm các vùng dễ mất nhiệt và rèn luyện thể dục đều giúp chống lạnh tốt.', 'Right. Keeping heat-loss areas warm plus regular exercise helps defend against cold.') },
              { text: q('Mặc thật mỏng để da tự tập chịu lạnh và không cần vận động gì thêm', 'Wear thin clothes to train your skin and avoid any movement'), feedback: q('Mặc quá mỏng khi trời rét làm cơ thể mất nhiệt nhanh, dễ bị cảm lạnh.', 'Thin clothes in cold air cause rapid heat loss and chills.') },
              { text: q('Đứng yên ngoài gió mạnh thật lâu để cơ thể run càng nhiều càng tốt', 'Stand still in strong wind so your body shivers as hard as possible'), feedback: q('Đứng lâu ngoài gió lạnh có thể gây hạ thân nhiệt nguy hiểm.', 'Standing long in cold wind risks dangerous hypothermia.') }
            ],
            explain: q('Khi trời lạnh cần giữ ấm cơ thể (nhất là ngực, cổ, chân, tay) kết hợp tập thể dục để nâng cao khả năng chống lạnh.', 'In cold weather, keep chest, neck, feet and hands warm and exercise regularly to build cold resilience.') }
        ],
        mission: q('Con thử dùng nhiệt kế điện tử đo thân nhiệt bản thân sáng nay (bình thường quanh 37 °C) và kiểm tra xem khi đi nắng hay trời lạnh mình đã che chắn, giữ ấm đúng cách chưa.',
          'Measure your temperature with a digital thermometer today (normal is around 37 °C) and check your sun or cold protection habits.')
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'skin-layers', front: q('Da người gồm 3 lớp nào từ ngoài vào trong?', 'What are the 3 skin layers from outside in?'),
            back: q('Lớp biểu bì (bảo vệ), lớp bì (mạch máu, tuyến mồ hôi, thụ quan) và lớp mỡ dưới da (cách nhiệt, đệm).', 'Epidermis (protection), dermis (vessels, sweat glands, receptors) and subcutaneous fat (insulation, cushioning).'),
            figure: { svg: picLayers, alt: q('Ba lớp của da.', 'Three layers of skin.') } },
          { id: 'normal-temp', front: q('Thân nhiệt người bình thường là bao nhiêu?', 'What is normal human body temperature?'),
            back: q('Khoảng 37 °C, dao động không quá 0,5 °C. Dưới 35 °C hoặc trên 38 °C gây rối loạn cơ quan.', 'About 37 °C, varying by no more than 0.5 °C. Below 35 °C or above 38 °C disrupts organs.') },
          { id: 'hot-response', front: q('Da phản ứng thế nào khi trời nóng?', 'How does skin respond when it is hot?'),
            back: q('Mao mạch dưới da dãn, cơ chân lông dãn, tuyến mồ hôi tăng tiết mồ hôi bay hơi mang nhiệt ra ngoài.', 'Skin capillaries widen, hair relaxes and evaporating sweat carries heat away.'),
            figure: { svg: picHot, alt: q('Da khi trời nóng.', 'Skin in hot weather.') } },
          { id: 'cold-response', front: q('Da và cơ phản ứng thế nào khi trời lạnh?', 'How do skin and muscles respond when it is cold?'),
            back: q('Mao mạch co, cơ chân lông co (nổi da gà), không tiết mồ hôi để giảm mất nhiệt; lạnh quá thì run cơ sinh nhiệt.', 'Capillaries narrow, goosebumps form and sweating stops to save heat; shivering produces heat.'),
            figure: { svg: picCold, alt: q('Da khi trời lạnh.', 'Skin in cold weather.') } },
          { id: 'clean-skin', front: q('Vì sao cần giữ da sạch hằng ngày?', 'Why should we keep skin clean every day?'),
            back: q('Da sạch diệt khoảng 85% vi khuẩn (da bẩn chỉ ~5%), giúp tránh bít tắc nang lông gây mụn và nấm da.', 'Clean skin kills about 85% of bacteria (dirty skin ~5%), helping prevent clogged pores, acne and fungal rashes.') }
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
   "vi": "Một học sinh THCS Việt Nam mặc đồ thể thao đang chạy bộ trên lối đi công viên nắng ấm, trên trán lấm tấm mồ hôi.",
   "en": "A Vietnamese middle school student in sportswear jogging along a sunny park path with light perspiration on the forehead."
  }
 },
 {
  "q": "b8-st-p2",
  "img": "rosy-cheeks-after-run",
  "h": 225,
  "alt": {
   "vi": "Một học sinh THCS Việt Nam mỉm cười ngồi nghỉ trên ghế đá sân trường sau khi chạy bộ dưới nắng, hai má hơi ửng đỏ.",
   "en": "A smiling Vietnamese middle school student resting on a sunny schoolyard bench after jogging with lightly flushed rosy cheeks."
  }
 },
 {
  "q": "b8-st-p3",
  "img": "cold-winter-walk",
  "h": 225,
  "alt": {
   "vi": "Một học sinh THCS Việt Nam đang đi bộ trên con phố mùa đông gió lạnh với lá rụng bay dưới bầu trời xám.",
   "en": "A Vietnamese middle school student walking along a chilly windy winter street with fallen leaves under a pale gray sky."
  }
 },
 {
  "q": "b8-st-a3",
  "img": "after-soccer-match",
  "h": 225,
  "alt": {
   "vi": "Một nam sinh THCS Việt Nam mặc áo bóng đá cầm quả bóng bước ra khỏi sân cỏ xanh nắng ấm sau trận đấu.",
   "en": "A smiling Vietnamese middle school boy in a soccer jersey walking off a sunny grass field holding a soccer ball."
  }
 },
 {
  "q": "b8-st-a4",
  "img": "windy-winter-street",
  "h": 225,
  "alt": {
   "vi": "Một con phố nhỏ ở miền Bắc Việt Nam vào sáng mùa đông gió lạnh, cành cây đung đưa dưới bầu trời u ám.",
   "en": "A quiet northern Vietnamese town street on a chilly windy winter morning with swaying tree branches under an overcast sky."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
