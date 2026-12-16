/* [Opus] s4-wind - Không khí chuyển động: gió và bão (Khoa học 4, Chủ đề Chất). Original text and figures.
 * The two-chimney box, the wind-level scenes and the tied-down house are drawn by the lab's own model
 * (lessons/s4-wind/widgets.js), so pictures and lab match. Chimney A is on the LEFT, B on the RIGHT.
 * Physics: warm air above the candle rises out of the candle's chimney; cooler air (with the incense smoke) is drawn DOWN
 * the other chimney, across the box, and UP and out above the candle.
 * Classes for tests: <path class="flow flow-in|flow-across|flow-out" data-x1 data-y1 data-x2 data-y2> (air arrows),
 * <path class="flame">, <g class="incense" data-side>, <path class="smoke-trail">, <g class="tree" data-bend>,
 * <ellipse class="leaf-fly">, <path class="roof-off">, <path class="tie-rope">, <rect class="sandbag">,
 * <path class="rise"> / <path class="inflow"> (warm air up / cooler air in, outside the box), <path class="blade">.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow, onCircle = KL.svg.onCircle;
  var M = KL.widgets['s4-wind/wind-box'].model;
  var INK = '#1e293b', MUTED = '#64748b', GREEN = '#15803d', RED = '#dc2626', BLUE = '#1d4ed8', ORANGE = '#c2410c', GUST = '#94a3b8';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  /* draw `inner` (made for another frame) moved by (x, y) and scaled by k */
  function at(x, y, k, inner) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + inner + '</g>'; }
  var L22 = function (fill) { return { size: 22, weight: 800, fill: fill || INK }; };
  /** an arrow with a class (so tests can find it): same look as KL.svg.arrow */
  function carrow(cls, x1, y1, x2, y2, color, w) { return arrow(x1, y1, x2, y2, color, w).replace('<path ', '<path class="' + cls + '" '); }
  function gust(x, y, len) { return '<path class="gust" d="M' + x + ',' + y + ' l' + len + ',0 q12,0 12,-8" fill="none" stroke="' + GUST + '" stroke-width="4" stroke-linecap="round"/>'; }
  function table(x1, x2, y) { return '<path d="M' + x1 + ',' + y + ' L' + x2 + ',' + y + '" stroke="#92400e" stroke-width="6" stroke-linecap="round"/>'; }
  function tick(x, y) { return '<path d="M' + x + ',' + y + ' l10,12 l20,-26" fill="none" stroke="' + GREEN + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function cross(x, y, r) { return '<path d="M' + (x - r) + ',' + (y - r) + ' L' + (x + r) + ',' + (y + r) + ' M' + (x + r) + ',' + (y - r) + ' L' + (x - r) + ',' + (y + r) + '" stroke="' + RED + '" stroke-width="7" stroke-linecap="round"/>'; }
  function particle(x, y, warm) {
    return '<circle class="gas ' + (warm ? 'warm' : 'cool') + '" cx="' + x + '" cy="' + y + '" r="6" fill="' + (warm ? '#fdba74' : '#38bdf8') + '" stroke="' + (warm ? ORANGE : '#0369a1') + '" stroke-width="2"/>';
  }
  /** a child's face looking right (same as s4-air) */
  function face(cx, cy) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="30" fill="#fcd9b6" stroke="#1e293b" stroke-width="3"/>' +
      '<path d="M' + (cx - 30) + ',' + (cy - 6) + ' A30,30 0 0 1 ' + (cx + 30) + ',' + (cy - 6) + ' Q' + cx + ',' + (cy - 20) + ' ' + (cx - 30) + ',' + (cy - 6) + ' Z" fill="#3f2a1d"/>' +
      '<circle cx="' + (cx - 10) + '" cy="' + (cy + 2) + '" r="3.5" fill="#1e293b"/><circle cx="' + (cx + 10) + '" cy="' + (cy + 2) + '" r="3.5" fill="#1e293b"/>' +
      '<path d="M' + (cx - 10) + ',' + (cy + 17) + ' Q' + cx + ',' + (cy + 25) + ' ' + (cx + 10) + ',' + (cy + 17) + '" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>';
  }

  /* ---------- the box with two chimneys (frame 400 x 270) ---------- */
  var picHook = card(M.boxSvg('left', { incense: 'right', smoke: 'start', labels: true }) + T(200, 92, '?', '?', { size: 44, weight: 800, fill: ORANGE }), 270);
  var picBoxFlow = card(M.boxSvg('left', { arrows: true, labels: true }) +
    T(56, 28, 'nóng', 'warm', L22(RED)) + T(352, 26, 'lạnh hơn', 'cooler', L22(BLUE)), 270);
  var picSmoke = card(M.boxSvg('left', { incense: 'right', smoke: 'trail', arrows: true, labels: true }), 270);
  var picCheckB = card(M.boxSvg('right', { incense: 'left', smoke: 'start', labels: true }) + T(200, 92, '?', '?', { size: 44, weight: 800, fill: ORANGE }), 270);

  /* ---------- warm air rises, cooler air flows in (frame 400 x 220) ---------- */
  var riseInner = (function () {
    var s = table(40, 360, 204) + M.candleSvg(200, 204, true, 1.3);
    [[184, 62], [218, 54], [200, 30], [168, 22], [234, 18]].forEach(function (p) { s += particle(p[0], p[1], true); });
    s += carrow('rise', 150, 96, 150, 24, RED, 6) + carrow('rise', 250, 96, 250, 24, RED, 6);
    [[34, 186], [56, 176], [78, 188], [322, 188], [344, 176], [366, 186]].forEach(function (p) { s += particle(p[0], p[1], false); });
    s += carrow('inflow', 98, 182, 166, 182, BLUE, 6) + carrow('inflow', 302, 182, 234, 182, BLUE, 6);
    return s;
  })();
  var picRise = card(riseInner + T(70, 52, 'bay lên', 'rises', L22(RED)) + T(330, 52, 'nóng', 'warm', L22(RED)) +
    T(70, 140, 'lạnh hơn', 'cooler', L22(BLUE)) + T(330, 140, 'lạnh hơn', 'cooler', L22(BLUE)), 220);

  /* outdoors: sunny ground heats the air, which rises; cooler air from the shade flows in = wind (frame 400 x 240) */
  var picOutdoor = (function () {
    var s = '<circle cx="40" cy="38" r="20" fill="#facc15" stroke="#ca8a04" stroke-width="3"/>';
    s += '<path d="M0,172 L200,172 L200,240 L16,240 A16,16 0 0 1 0,224 Z" fill="#fcd34d"/><path d="M200,172 L400,172 L400,224 A16,16 0 0 1 384,240 L200,240 Z" fill="#86efac"/>';
    s += '<path d="M0,172 L400,172" stroke="#92400e" stroke-width="3"/>';
    s += '<rect x="322" y="112" width="14" height="60" fill="#92400e"/><circle cx="329" cy="98" r="34" fill="#22c55e" stroke="#15803d" stroke-width="3"/>';
    s += carrow('rise', 80, 160, 80, 72, RED, 6) + carrow('rise', 140, 160, 140, 72, RED, 6);
    s += carrow('inflow', 296, 158, 186, 158, BLUE, 7);
    s += T(245, 128, 'gió', 'wind', L22(BLUE));
    s += T(100, 204, 'chỗ nóng', 'warm place', L22(RED)) + T(300, 204, 'chỗ mát', 'cool place', L22(BLUE));
    return card(s, 240);
  })();

  /* ---------- light wind helps ---------- */
  function shirt(x, y, color, rot) {
    return '<g transform="rotate(' + rot + ' ' + x + ' ' + y + ')"><path d="M' + (x - 22) + ',' + y + ' L' + (x + 22) + ',' + y + ' L' + (x + 36) + ',' + (y + 14) + ' L' + (x + 26) + ',' + (y + 24) + ' L' + (x + 22) + ',' + (y + 18) +
      ' L' + (x + 22) + ',' + (y + 62) + ' L' + (x - 22) + ',' + (y + 62) + ' L' + (x - 22) + ',' + (y + 18) + ' L' + (x - 26) + ',' + (y + 24) + ' L' + (x - 36) + ',' + (y + 14) + ' Z" fill="' + color + '" stroke="#334155" stroke-width="2.5" stroke-linejoin="round"/></g>';
  }
  var dryInner = (function () {
    var s = '<circle cx="200" cy="30" r="18" fill="#facc15" stroke="#ca8a04" stroke-width="3"/>';
    s += '<path d="M60,200 L60,66 M360,200 L360,66" stroke="#78350f" stroke-width="6" stroke-linecap="round"/><path d="M60,70 Q210,92 360,70" fill="none" stroke="#475569" stroke-width="3"/>';
    s += shirt(140, 80, '#f472b6', -22) + shirt(220, 82, '#60a5fa', -22) + shirt(298, 78, '#facc15', -22);
    s += gust(8, 130, 40) + gust(8, 170, 30) + gust(20, 100, 24);
    return s + '<path d="M0,204 L400,204" stroke="#15803d" stroke-width="4"/>';
  })();
  var picDry = card(dryInner, 220);
  var sailInner = (function () {
    var s = '<path d="M0,150 L400,150 L400,204 A16,16 0 0 1 384,220 L16,220 A16,16 0 0 1 0,204 Z" fill="#93c5fd"/><path d="M0,156 q20,-8 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0" fill="none" stroke="#1d4ed8" stroke-width="3"/>';
    s += '<path d="M200,152 L200,36" stroke="#78350f" stroke-width="6" stroke-linecap="round"/>';
    s += '<path class="sail" d="M204,40 Q276,90 204,140 Z" fill="#fff7ed" stroke="#9a3412" stroke-width="3" stroke-linejoin="round"/>';
    s += '<path d="M130,150 L290,150 L266,180 L152,180 Z" fill="#b45309" stroke="#78350f" stroke-width="3" stroke-linejoin="round"/>';
    s += gust(20, 70, 70) + gust(36, 104, 64) + gust(20, 138, 54);
    s += arrow(300, 200, 370, 200, GREEN, 6);
    return s;
  })();
  var picSail = card(sailInner, 220);
  var picTurbine = (function () {
    var s = '<path d="M0,202 L400,202" stroke="#15803d" stroke-width="4"/>';
    // a traditional windmill: 4 sails
    s += '<path d="M90,202 L102,104 L126,104 L138,202 Z" fill="#fde68a" stroke="#92400e" stroke-width="3"/><path d="M98,108 L114,84 L130,108 Z" fill="#b91c1c" stroke="#7f1d1d" stroke-width="2"/>';
    [20, 110, 200, 290].forEach(function (d) {
      var tip = onCircle(114, 96, 62, d), mid = onCircle(114, 96, 34, d + 12), mid2 = onCircle(114, 96, 60, d + 16);
      s += '<path class="blade" d="M114,96 L' + tip.x + ',' + tip.y + ' L' + mid2.x + ',' + mid2.y + ' L' + mid.x + ',' + mid.y + ' Z" fill="#f8fafc" stroke="#475569" stroke-width="3" stroke-linejoin="round"/>';
    });
    s += '<circle cx="114" cy="96" r="6" fill="#475569"/>';
    // a wind turbine: 3 blades, 120 degrees apart
    s += '<path d="M282,202 L288,92 L296,92 L302,202 Z" fill="#e2e8f0" stroke="#64748b" stroke-width="3"/>';
    [10, 130, 250].forEach(function (d) {
      var tip = onCircle(292, 86, 66, d), side = onCircle(292, 86, 18, d + 40);
      s += '<path class="blade" d="M292,86 L' + side.x + ',' + side.y + ' L' + tip.x + ',' + tip.y + ' Z" fill="#f8fafc" stroke="#475569" stroke-width="3" stroke-linejoin="round"/>';
    });
    s += '<circle cx="292" cy="86" r="8" fill="#64748b"/>';
    s += gust(190, 150, 40) + gust(196, 184, 34) + gust(4, 190, 50);
    return card(s, 220);
  })();

  /* ---------- wind levels: the lab's own scene (frame 400 x 220) ---------- */
  function level(n) {
    var L = M.windLevel(n);
    return card(M.sceneSvg(n) + '<rect x="236" y="8" width="148" height="56" rx="12" fill="#ffffff" fill-opacity="0.9"/>' + T(310, 34, L.label.vi.toLowerCase(), L.label.en.toLowerCase(), L22(n >= 2 ? RED : INK)), 220);
  }
  var picLight = level(1), picStrong = level(2), picStorm = level(3);
  var picStormPlain = card(M.sceneSvg(3), 220);

  /* ---------- getting ready for a storm ---------- */
  var tiedInner = '<rect x="0" y="0" width="400" height="220" rx="16" fill="#cbd5e1"/>' + M.GROUND +
    M.houseSvg(210, 196) + gust(10, 60, 60) + gust(16, 110, 46) + gust(320, 40, 50);
  var picTied = card(tiedInner, 220);
  var picForecast = (function () {
    var s = '<rect x="30" y="34" width="180" height="120" rx="10" fill="#1e293b"/><rect x="42" y="46" width="156" height="96" rx="4" fill="#bae6fd"/>';
    s += '<path d="M90,154 L76,184 M150,154 L164,184" stroke="#1e293b" stroke-width="6" stroke-linecap="round"/>';
    // the storm sign on the screen: a red eye with two curled arms
    s += '<circle cx="120" cy="94" r="12" fill="' + RED + '"/><path d="M120,82 Q150,66 160,90 M120,106 Q90,122 80,98" fill="none" stroke="' + RED + '" stroke-width="7" stroke-linecap="round"/>';
    // a radio with sound waves
    s += '<path d="M268,96 L330,52" stroke="#334155" stroke-width="4" stroke-linecap="round"/>';
    s += '<rect x="250" y="96" width="126" height="76" rx="12" fill="#f97316" stroke="#9a3412" stroke-width="3"/><circle cx="290" cy="134" r="22" fill="#fed7aa" stroke="#9a3412" stroke-width="3"/>';
    s += '<rect x="328" y="114" width="34" height="12" rx="4" fill="#fed7aa"/><rect x="328" y="140" width="34" height="12" rx="4" fill="#fed7aa"/>';
    s += '<path d="M236,120 q-12,14 0,28 M222,112 q-20,22 0,44" fill="none" stroke="' + MUTED + '" stroke-width="4" stroke-linecap="round"/>';
    return card(s + '<path d="M0,198 L400,198" stroke="#92400e" stroke-width="5"/>', 220);
  })();
  var picKit = (function () {
    var s = table(20, 380, 196);
    // a torch with its beam
    s += '<path d="M176,126 L268,96 L268,184 L176,154 Z" fill="#fde68a" fill-opacity="0.8"/>';
    s += '<rect x="40" y="124" width="104" height="34" rx="8" fill="#334155"/><path d="M144,118 L176,110 L176,170 L144,164 Z" fill="#475569" stroke="#1e293b" stroke-width="2"/>';
    s += '<rect x="80" y="132" width="20" height="18" rx="4" fill="#facc15"/>';
    // two bottles of drinking water
    [300, 352].forEach(function (x) {
      s += '<rect class="bottle" x="' + (x - 20) + '" y="92" width="40" height="104" rx="10" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="3"/>' +
        '<rect x="' + (x - 9) + '" y="76" width="18" height="18" rx="3" fill="#1d4ed8"/><rect x="' + (x - 20) + '" y="130" width="40" height="26" fill="#ffffff" stroke="#1d4ed8" stroke-width="2"/>';
    });
    return card(s, 220);
  })();
  var picIndoor = (function () {
    var s = '<rect x="0" y="0" width="400" height="196" rx="16" fill="#fef3c7"/><path d="M0,196 L400,196" stroke="#92400e" stroke-width="5"/>';
    // the window: storm outside
    s += '<rect x="20" y="34" width="104" height="112" fill="#64748b" stroke="#78350f" stroke-width="6"/><path d="M72,34 L72,146 M20,90 L124,90" stroke="#78350f" stroke-width="4"/>';
    s += '<path d="M48,146 Q50,110 70,96" fill="none" stroke="#3f2a1d" stroke-width="6"/><circle cx="78" cy="88" r="15" fill="#15803d"/>';
    for (var r = 0; r < 7; r++) s += '<path d="M' + (28 + r * 14) + ',' + (44 + (r * 29) % 70) + ' l8,14" stroke="#bfdbfe" stroke-width="3" stroke-linecap="round"/>';
    // the child far from the window
    s += face(344, 104) + '<path d="M314,140 Q344,170 374,140 L384,196 L304,196 Z" fill="#38bdf8" stroke="#1e293b" stroke-width="3"/>';
    s += arrow(212, 176, 140, 176, MUTED, 4) + arrow(212, 176, 292, 176, MUTED, 4);
    s += T(212, 106, 'xa cửa kính', 'away from glass', L22(GREEN));
    return card(s, 220);
  })();
  function boat(x, y, rot) {
    return '<g class="boat" transform="rotate(' + rot + ' ' + x + ' ' + y + ')"><path d="M' + (x - 44) + ',' + y + ' L' + (x + 44) + ',' + y + ' L' + (x + 30) + ',' + (y + 22) + ' L' + (x - 30) + ',' + (y + 22) + ' Z" fill="#b45309" stroke="#78350f" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M' + x + ',' + y + ' L' + x + ',' + (y - 40) + '" stroke="#78350f" stroke-width="4"/></g>';
  }
  var picNoSea = (function () {
    var s = '<rect x="0" y="0" width="400" height="220" rx="16" fill="#cbd5e1"/>';
    s += '<path d="M230,46 q0,-20 22,-18 q8,-18 30,-10 q20,-6 26,12 q16,2 14,16 Z" fill="#475569"/>';
    s += '<path d="M0,150 L190,150 L250,220 L16,220 A16,16 0 0 1 0,204 Z" fill="#fcd34d"/>';
    s += '<path d="M190,150 L400,110 L400,204 A16,16 0 0 1 384,220 L250,220 Z" fill="#1d4ed8" fill-opacity="0.75"/>';
    s += '<path d="M226,170 q20,-26 40,-6 M276,146 q20,-26 40,-6 M326,130 q20,-26 40,-6 M300,196 q20,-26 40,-6" fill="none" stroke="#e0f2fe" stroke-width="5" stroke-linecap="round"/>';
    // a boat pulled up on the shore and tied to a post
    s += boat(100, 162, 0) + '<path d="M30,180 L30,140" stroke="#78350f" stroke-width="8" stroke-linecap="round"/><path class="tie-rope" d="M30,150 L58,168" stroke="#1e293b" stroke-width="3"/>' + tick(120, 104);
    // a boat out in the big waves: no!
    s += boat(318, 124, -18) + cross(318, 108, 30);
    return card(s, 220);
  })();

  /* ---------- summary: the whole lesson on one spine ---------- */
  var figMap = (function () {
    var rowH = 112, top = 84, H = top + 5 * rowH + 6;
    var s = '<svg viewBox="0 0 400 ' + H + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + H + '" rx="16" fill="#f8fafc"/>';
    s += '<rect x="110" y="6" width="180" height="70" rx="22" fill="#e0f2fe" stroke="#0369a1" stroke-width="4"/>' + T(200, 40, 'Gió', 'Wind', { size: 28, weight: 800, fill: '#0369a1' });
    s += '<path d="M24,66 L24,' + (top + 4 * rowH + 50) + '" stroke="#0369a1" stroke-width="4"/><path d="M110,40 L24,40 L24,66" fill="none" stroke="#0369a1" stroke-width="4"/>';
    var rows = [
      { pic: at(46, 16, 0.25, M.boxSvg('left', { incense: 'right', smoke: 'trail', arrows: true })), vi: 'Không khí', en: 'Moving air', vi2: 'chuyển động là gió', en2: 'is wind', fill: BLUE },
      { pic: at(46, 22, 0.25, riseInner), vi: 'Nóng thì bay lên', en: 'Warm air rises', vi2: 'lạnh hơn tràn tới', en2: 'cooler air flows in', fill: RED, fill2: BLUE },
      { pic: at(46, 22, 0.25, sailInner), vi: 'Gió nhẹ có ích', en: 'Light wind helps', vi2: 'phơi khô, đẩy buồm', en2: 'dries, pushes sails', fill: GREEN },
      { pic: at(46, 22, 0.25, M.sceneSvg(3)), vi: 'Bão gây hại', en: 'Storms do harm', vi2: 'đổ cây, tốc mái', en2: 'trees fall, roofs fly', fill: RED },
      { pic: at(46, 22, 0.25, tiedInner), vi: 'Phòng chống bão', en: 'Get ready for storms', vi2: 'ở yên trong nhà', en2: 'stay indoors', fill: ORANGE }
    ];
    rows.forEach(function (r, i) {
      var y = top + i * rowH;
      s += '<path d="M24,' + (y + 50) + ' L44,' + (y + 50) + '" stroke="#0369a1" stroke-width="4"/>';
      s += '<rect x="44" y="' + y + '" width="104" height="100" rx="12" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>';
      s += '<g transform="translate(0 ' + y + ')">' + r.pic + '</g>';
      s += T(160, y + 30, r.vi, r.en, { size: 22, weight: 800, fill: r.fill, anchor: 'start' }) + T(160, y + 78, r.vi2, r.en2, { size: 22, weight: 800, fill: r.fill2 || r.fill, anchor: 'start' });
    });
    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 's4-wind',
    version: 3,
    minutes: 25,
    summary: q('Thắp nến dưới một ống của cái hộp kín, khói hương lại chui vào ống kia. Không khí đang làm gì vậy?', 'Light a candle under one chimney of a closed box, and incense smoke goes into the other one. What is the air doing?'),

    terms: [
      { vi: 'gió', en: 'wind', note: q('không khí chuyển động tạo thành gió', 'moving air makes wind') },
      { vi: 'không khí nóng', en: 'warm air', note: q('nhẹ hơn nên bay lên cao', 'it is lighter, so it rises') },
      { vi: 'không khí lạnh hơn', en: 'cooler air', note: q('tràn tới thế chỗ không khí nóng vừa bay lên', 'flows in to take the place of the warm air that rose') },
      { vi: 'bão', en: 'storm', note: q('gió rất mạnh, thường kèm mưa to', 'very strong wind, often with heavy rain') },
      { vi: 'dự báo thời tiết', en: 'weather forecast', note: q('tin báo trước trời sẽ nắng, mưa hay có bão', 'news that tells you early about sun, rain or storms') },
      { vi: 'chằng chống nhà cửa', en: 'tying down the house', note: q('buộc chặt mái, chèn bao cát để gió không tốc mái', 'tying the roof and adding sandbags so the wind cannot tear it off') },
      { vi: 'điện gió', en: 'wind power', note: q('dùng sức gió quay cánh quạt để làm ra điện', 'using the wind to turn blades and make electricity') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Nhận biết cấp gió và cách phòng chống bão', en: 'Wind strength levels and storm safety tips' },
        url: 'https://www.youtube.com/watch?v=NLgwnziHd1o' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Thí nghiệm giải thích nguyên nhân tạo ra gió', en: 'Experiment explaining how wind forms' },
        url: 'https://www.youtube.com/watch?v=JWer1hmdPTc' },
      { kind: 'video', lang: 'vi', source: 'THẦY KIỆT', verified: '2026-12-16',
        title: { vi: 'Luyện tập nhận biết gió bão và xử lí an toàn', en: 'Practice on wind, storms, and safe actions' },
        url: 'https://www.youtube.com/watch?v=oBVML_s8ZJM' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Vì sao có gió? (tiếng Anh)', 'What causes wind? (English)'),
        url: search('what causes wind for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('An toàn khi có bão (tiếng Anh)', 'Storm safety for kids (English)'),
        url: search('storm safety for kids') }
    ],

    steps: {
      hook: {
        scenario: q('Một cái hộp kín có hai ống A và B. Thắp nến dưới ống A, rồi cầm que hương đang cháy ở miệng ống B.', 'A closed box has two chimneys, A and B. A candle burns under chimney A. You hold a smoking incense stick at the top of chimney B.'),
        figure: { svg: picHook, alt: q('Hộp kín có hai ống. Nến cháy dưới ống A bên trái, que hương ở miệng ống B bên phải, khói vừa bốc ra.', 'A closed box with two chimneys. A candle burns under chimney A on the left; incense smokes at the top of chimney B on the right.') },
        prompt: q('Khói hương sẽ đi đâu?', 'Where will the smoke go?'),
        options: [
          { text: q('Bị hút vào ống B, rồi bay ra ở ống A', 'Drawn into B, then out of A') },
          { text: q('Bay thẳng lên trời ngay trên ống B', 'Straight up into the sky above B') },
          { text: q('Chui vào ống A, rồi bay ra ở ống B', 'Into A, then out of B') }
        ],
        answer: 0,
        reveal: q('Khói hương bị hút vào ống B, chạy qua hộp rồi bay ra ở ống A! Không khí trong hộp đang chuyển động.\nCon thử ngay trong phần thí nghiệm nhé.', 'The smoke is drawn down into B, goes across the box and comes out of A! The air in the box is moving.\nTry it yourself in the experiment.')
      },

      explore: {
        intro: q('Có hai phần là **hộp hai ống** và **mức gió**. Con bấm các nút to để thử xem sao.', 'Two parts: the **two-chimney box** and **wind levels**. Press the big buttons to try them.'),
        widget: 's4-wind/wind-box',
        tasks: [
          { id: 'light-a', auto: true, text: q('Thắp nến ở ống A, để hương ở ống B. Khói đi đường nào?', 'Light the candle under A and hold the incense at B. Which way does the smoke go?') },
          { id: 'light-b', auto: true, text: q('Thắp nến ở ống B, để hương ở ống A. Khói có đi ngược lại không?', 'Light the candle under B and hold the incense at A. Does the smoke go the other way?') },
          { id: 'no-candle', auto: true, text: q('Bấm “Tắt nến”. Khói hương còn bị hút vào hộp không?', 'Press “Blow out the candle”. Is the smoke still drawn into the box?') },
          { id: 'storm', auto: true, text: q('Sang phần mức gió, bấm “Bão”. Con cần làm gì để an toàn?', 'Go to wind levels and press “Storm”. What should you do to stay safe?') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Bài trước con biết không khí có khắp nơi. Bài này con xem không khí chuyển động ra sao.', 'In the last lesson you learned that air is everywhere. Now watch air move.') },
          { type: 'chain', title: q('Vì sao khói đi vào ống B?', 'Why does the smoke go into B?'), items: [
            { svg: picRise, alt: q('Cây nến đang cháy. Không khí phía trên ngọn lửa nóng lên và bay lên. Không khí lạnh hơn ở hai bên tràn vào.', 'A burning candle. The air above the flame gets warm and rises. Cooler air from both sides flows in.'),
              text: q('Nến làm không khí phía trên nóng lên. Không khí nóng bay lên.', 'The candle warms the air above it. Warm air rises.') },
            { svg: picBoxFlow, alt: q('Hộp hai ống, nến dưới ống A. Mũi tên xanh đi xuống ống B, chạy ngang qua hộp. Mũi tên đỏ đi lên, ra khỏi ống A.', 'The two-chimney box, candle under A. A blue arrow goes down chimney B and across the box. A red arrow goes up and out of chimney A.'),
              text: q('Không khí lạnh hơn tràn vào ống B, thế chỗ không khí nóng.', 'Cooler air flows in through B to take the warm air\'s place.') },
            { svg: picSmoke, alt: q('Khói hương ở miệng ống B bị hút xuống ống B, chạy ngang qua hộp, rồi bay lên ra khỏi ống A phía trên nến.', 'The incense smoke at the top of B is drawn down B, across the box, then up and out of A above the candle.'),
              text: q('Khói hương đi theo dòng không khí, vào ống B rồi ra ống A.', 'The smoke follows the moving air: in at B, out at A.') },
            { svg: picOutdoor, alt: q('Ngoài trời, ở chỗ đất nắng nóng thì không khí bay lên, còn không khí chỗ bóng cây mát tràn sang tạo thành gió.', 'Outdoors: on the sunny ground the warm air rises. Cool air from the shade flows towards the warm place: that is wind.'),
              text: q('Không khí đi từ chỗ lạnh hơn sang chỗ nóng hơn, tạo thành gió.', 'Air moves from a cooler place to a warmer place. That makes wind.') }
          ] },
          { type: 'check', question: { id: 'c-box', type: 'mcq',
            prompt: q('Giờ đặt nến dưới ống B, cầm hương ở ống A. Khói hương đi thế nào?', 'Now the candle is under B and the incense is at A. Where does the smoke go?'),
            figure: { svg: picCheckB, alt: q('Hộp hai ống, nến cháy dưới ống B bên phải, que hương ở miệng ống A bên trái.', 'The two-chimney box, candle burning under B on the right, incense at the top of A on the left.') },
            options: [
              { text: q('Vào ống A, rồi ra ở ống B', 'In at A, then out of B'), correct: true, feedback: q('Đúng rồi. Nến ở ống B nên không khí nóng bay lên ở ống B. Không khí lạnh hơn tràn vào ống A, kéo khói theo.', 'Yes. The candle is under B, so warm air rises out of B. Cooler air flows in at A and pulls the smoke along.') },
              { text: q('Vào ống B, rồi ra ở ống A', 'In at B, then out of A'), feedback: q('Đó là khi nến ở ống A. Nến đổi chỗ thì dòng không khí cũng đổi chiều, khói vào ở ống không có nến.', 'That was when the candle was under A. Move the candle and the air turns round: smoke goes in where there is no candle.') },
              { text: q('Bay thẳng lên, không vào hộp', 'Straight up, not into the box'), feedback: q('Ống A không có nến nên không khí ở đó lạnh hơn, tràn vào hộp rồi kéo theo khói.', 'Chimney A has no candle, so its air is cooler and is pulled into the box. The smoke goes in with it.') }
            ],
            explain: q('Khói luôn vào ở ống không có nến và ra ở ống có nến.', 'The smoke always goes in at the chimney without the candle and comes out of the one with the candle.') } },
          { type: 'callout', kind: 'myth', text: q('**“Không khí nóng đi xuống.”** Chưa đúng. Không khí nóng nhẹ hơn nên bay lên. Không khí lạnh hơn tràn tới thế chỗ.', '**“Warm air goes down.”** Not quite. Warm air is lighter, so it rises. Cooler air flows in to take its place.') },
          { type: 'callout', kind: 'tip', text: q('Trong hình, mũi tên đỏ là không khí nóng, mũi tên xanh là không khí lạnh hơn.', 'In the pictures, red arrows show warm air and blue arrows show cooler air.') },
          { type: 'chain', title: q('Gió nhẹ có ích', 'A light wind helps us'), items: [
            { svg: picDry, alt: q('Quần áo phơi trên dây bay phấp phới trong gió.', 'Clothes on a line flapping in the wind.'),
              text: q('Gió giúp quần áo phơi mau khô và làm mát cho người.', 'Wind dries clothes fast and cools us down.') },
            { svg: picSail, alt: q('Gió thổi căng cánh buồm, con thuyền chạy trên biển.', 'The wind fills the sail and the boat moves across the sea.'),
              text: q('Gió đẩy cánh buồm giúp thuyền chạy trên biển.', 'Wind pushes the sail, and the boat moves.') },
            { svg: picTurbine, alt: q('Một cối xay gió bốn cánh và một tua-bin điện gió ba cánh đang quay trong gió.', 'A windmill with four sails and a wind turbine with three blades turning in the wind.'),
              text: q('Gió làm quay cối xay gió và tua-bin điện gió làm ra điện.', 'Wind turns windmills and wind turbines that make electricity.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Cây đung đưa tạo ra gió.”** Ngược lại mới đúng. Gió làm cây đung đưa, còn khi lặng gió thì cây đứng yên.', '**“Swaying trees make the wind.”** It is the other way round. Wind makes trees sway. With no wind, trees stand still.') },
          { type: 'chain', title: q('Gió càng mạnh càng nguy hiểm', 'The stronger the wind, the more dangerous'), items: [
            { svg: picLight, alt: q('Trời nắng, gió nhẹ làm cây hơi nghiêng và vài chiếc lá bay.', 'Light wind: the tree leans a little, a few leaves fly, the sun is out.'),
              text: q('Gió nhẹ làm lá rung rinh, cành nhỏ đung đưa.', 'A light wind makes leaves flutter and twigs sway.') },
            { svg: picStrong, alt: q('Trời nhiều mây, gió mạnh làm cây nghiêng hẳn và nhiều lá bay.', 'Strong wind: the tree bends a lot, many leaves fly, the sky is cloudy.'),
              text: q('Gió mạnh làm cành to lắc mạnh, đi ngược gió rất khó.', 'A strong wind shakes big branches. Walking into it is hard.') },
            { svg: picStorm, alt: q('Trời mưa bão rất to, cây cong rạp, cành gãy rơi xuống đất và mái nhà bị tốc bay đi.', 'Storm: the tree bends low, a branch has broken off, the roof is torn off, heavy rain.'),
              text: q('Bão làm đổ cây, tốc mái nhà, mưa to gây ngập lụt.', 'A storm knocks down trees, tears off roofs and brings floods.') }
          ] },
          { type: 'check', question: { id: 'c-safe', type: 'mcq',
            prompt: q('Bão đang đến gần. Con nên ở đâu cho an toàn?', 'A storm is coming. Where should you be to stay safe?'),
            figure: { svg: picStormPlain, alt: q('Trời mưa bão to, cây cong rạp, cành gãy và mái nhà bị tốc.', 'Storm: a bent tree, a broken branch, a roof torn off, heavy rain.') },
            options: [
              { text: q('Trong nhà, xa cửa kính', 'Indoors, away from glass'), correct: true, feedback: q('Chuẩn rồi. Ở trong nhà con tránh được gió mạnh và cây đổ. Đứng xa cửa kính để không bị mảnh kính vỡ bắn vào.', 'Right. Indoors you are safe from the wind and falling trees. Stay away from glass so broken pieces cannot hit you.') },
              { text: q('Ngoài sân để xem bão', 'Outside, to watch the storm'), feedback: q('Ra ngoài lúc này rất nguy hiểm. Gió mạnh có thể cuốn cành cây, mái tôn bay vào người.', 'Going outside is very dangerous. Branches and roof sheets blown by the wind can hit you.') },
              { text: q('Dưới gốc cây to để trú', 'Under a big tree for shelter'), feedback: q('Gió bão làm gãy cành, đổ cây. Đứng dưới cây to dễ bị cây đè.', 'Storm winds break branches and knock trees down. Under a big tree you could be crushed.') }
            ],
            explain: q('Khi có bão, con ở trong nhà, tránh xa cửa kính, cây to và cột điện.', 'In a storm, stay indoors, away from glass, big trees and power poles.') } },
          { type: 'callout', kind: 'myth', text: q('**“Bão đến thì ra ngoài xem cho biết.”** Không được đâu! Gió bão cuốn cành cây, mái tôn bay lung tung, rất nguy hiểm.', '**“When a storm comes, go out and watch.”** No! Storm winds throw branches and roof sheets around. It is very dangerous.') },
          { type: 'chain', title: q('Phòng chống bão', 'Getting ready for a storm'), items: [
            { svg: picForecast, alt: q('Ti vi chiếu kí hiệu cơn bão, bên cạnh là cái đài đang phát tin.', 'A TV shows the storm sign, next to a radio giving the news.'),
              text: q('Nghe dự báo thời tiết để biết trước bão sắp đến.', 'Listen to the weather forecast to know a storm is coming.') },
            { svg: picTied, alt: q('Ngôi nhà buộc 4 sợi dây giữ mái xuống cọc và chèn 3 bao cát.', 'A house with its roof tied to stakes by 4 ropes and held by 3 sandbags.'),
              text: q('Chằng chống nhà cửa, buộc chặt mái, chèn bao cát.', 'Tie down the house: rope the roof, add sandbags.') },
            { svg: picKit, alt: q('Một cái đèn pin đang bật và hai chai nước uống.', 'A torch that is on and two bottles of drinking water.'),
              text: q('Chuẩn bị sẵn đèn pin và nước uống.', 'Have a torch and drinking water ready.') },
            { svg: picIndoor, alt: q('Ngoài cửa sổ mưa bão. Bạn nhỏ ngồi trong nhà, cách xa cửa kính.', 'A storm outside the window. A child sits indoors, far from the glass.'),
              text: q('Ở trong nhà, tránh xa cửa kính, cây to, cột điện.', 'Stay indoors, away from glass, big trees and power poles.') },
            { svg: picNoSea, alt: q('Một chiếc thuyền đã kéo lên bờ, buộc vào cọc. Chiếc thuyền ngoài biển sóng to bị gạch chéo đỏ.', 'A boat pulled up on the beach and tied to a post. A boat out in the big waves is crossed out in red.'),
              text: q('Thuyền không ra biển, kéo lên bờ buộc chắc.', 'Boats stay off the sea, pulled up and tied.') }
          ] },
          { type: 'callout', kind: 'warning', text: q('Khi có bão, con ở trong nhà, tránh xa cửa kính, cây to, cột điện và nghe lời người lớn. Thí nghiệm với nến chỉ làm cùng bố mẹ.', 'In a storm, stay indoors, away from glass, big trees and power poles, and listen to adults. Only do the candle experiment with a parent.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ gió có 5 nhánh. Không khí chuyển động là gió với hình hộp hai ống. Nóng thì bay lên, lạnh hơn tràn tới với hình cây nến. Gió nhẹ có ích với hình thuyền buồm. Bão gây hại với hình cây đổ, tốc mái. Phòng chống bão với hình ngôi nhà chằng chống.', 'A map of wind with 5 branches. Moving air is wind: the two-chimney box. Warm air rises, cooler air flows in: a candle. A light wind helps: a sailing boat. Storms do harm: trees fall, roofs fly. Get ready for storms: a tied-down house.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picSmoke, alt: q('Khói hương vào ống B, ra ống A phía trên nến.', 'Smoke in at B, out of A above the candle.'), text: q('Không khí chuyển động tạo thành gió.', 'Moving air makes wind.') },
          { svg: picRise, alt: q('Không khí nóng trên nến bay lên, không khí lạnh hơn tràn vào.', 'Warm air above the candle rises; cooler air flows in.'), text: q('Nóng bay lên, lạnh hơn tràn tới.', 'Warm air rises; cooler air flows in.') },
          { svg: picOutdoor, alt: q('Gió thổi từ chỗ bóng mát sang chỗ đất nóng.', 'Wind blows from the cool shade to the warm ground.'), text: q('Gió thổi từ chỗ mát sang chỗ nóng.', 'Wind blows from cool places to warm ones.') },
          { svg: picSail, alt: q('Thuyền buồm chạy nhờ gió.', 'A sailing boat moved by the wind.'), text: q('Gió nhẹ có ích cho con người.', 'A light wind is useful.') },
          { svg: picStorm, alt: q('Bão làm cây cong rạp, tốc mái nhà.', 'A storm bends trees and tears off roofs.'), text: q('Bão làm đổ cây, tốc mái nhà.', 'Storms knock down trees and tear off roofs.') },
          { svg: picTied, alt: q('Ngôi nhà có mái buộc dây và chèn bao cát.', 'A house tied down with ropes and sandbags.'), text: q('Có bão thì chằng nhà, ở trong nhà.', 'In a storm, tie down the house and stay in.') }
        ],
        links: [
          { lesson: 's4-air', note: q('Ở bài trước con đã biết không khí có ở khắp nơi và nến cháy cần khí oxygen. Sang bài này, con thấy không khí còn chuyển động được. Chỗ nóng thì không khí bay lên, không khí lạnh hơn tràn tới tạo thành gió. Nhờ có không khí mới tràn vào nên nến trong hộp vẫn cháy đều.', 'In the last lesson you learned that air is everywhere and a candle needs oxygen to burn. This lesson shows that air can move. Warm air rises and cooler air flows in: that is wind. Fresh air keeps flowing in, so the candle in the box keeps burning.') }
        ]
      },

      practice: {
        questions: [
          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: q('Nến ở ống A, hương ở ống B. Con xếp các bước cho đúng thứ tự.', 'The candle is under A and the incense is at B. Put the steps in order.'),
            items: [
              { text: q('Nến làm không khí ở ống A nóng lên', 'The candle warms the air in A') },
              { text: q('Không khí nóng bay lên, ra khỏi ống A', 'The warm air rises out of A') },
              { text: q('Không khí lạnh hơn tràn vào ống B', 'Cooler air flows in through B') },
              { text: q('Khói hương đi theo vào ống B, rồi ra ống A', 'The smoke goes in at B and out of A') }
            ],
            wrongFeedback: q('Phải có không khí nóng bay lên trước, rồi không khí lạnh hơn mới tràn vào thế chỗ, kéo khói theo.', 'First the warm air must rise. Then cooler air flows in to take its place and pulls the smoke along.'),
            explain: q('Nến làm nóng không khí, không khí nóng bay lên, không khí lạnh hơn tràn vào và kéo khói theo.', 'The candle warms the air, warm air rises, cooler air flows in, and the smoke goes with it.') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Na nói: “Cây đung đưa nên mới có gió.” Na sai ở đâu?', 'Na says: “Trees sway, and that makes the wind.” What is wrong?'),
            options: [
              { text: q('Ngược lại, gió làm cây đung đưa', 'It is the wind that makes trees sway'), correct: true, feedback: q('Đúng vậy. Gió là không khí chuyển động. Gió thổi vào cây nên cây mới đung đưa.', 'Yes. Wind is moving air. The wind blows on the tree, so the tree sways.') },
              { text: q('Na đúng, cành cây quạt ra gió đó', 'Na is right: branches fan the air'), feedback: q('Ngày lặng gió, cây đứng yên. Cây không tự quạt ra gió, mà gió làm cây đung đưa.', 'On a calm day trees stand still. Trees do not fan out wind; wind makes them sway.') },
              { text: q('Gió chỉ có khi trời đang mưa', 'There is only wind when it rains'), feedback: q('Trời nắng vẫn có gió. Hễ không khí đi từ chỗ lạnh hơn sang chỗ nóng hơn là tạo thành gió.', 'There is wind on sunny days too. Wind comes when air moves from a cooler place to a warmer one.') }
            ],
            explain: q('Gió là không khí chuyển động. Gió làm cây đung đưa, không phải cây làm ra gió.', 'Wind is moving air. Wind makes trees sway; trees do not make wind.') },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu không thắp nến, khói hương ở miệng ống B sẽ thế nào?', 'If the candle is not lit, what does the smoke at the top of B do?'),
            options: [
              { text: q('Chỉ bay lên từ từ, không vào hộp', 'It just rises slowly, not into the box'), correct: true, feedback: q('Chính xác. Không có nến thì không khí trong hộp không chuyển động, không có dòng nào kéo khói vào.', 'Exactly. With no candle the air in the box does not move, so nothing pulls the smoke in.') },
              { text: q('Vẫn bị hút vào ống B như cũ', 'It is still drawn into B'), feedback: q('Khói bị hút vào là nhờ nến làm nóng không khí ở ống kia. Không có nến thì không có dòng không khí đó.', 'The smoke was pulled in because the candle warmed the air in the other chimney. No candle, no moving air.') },
              { text: q('Rơi xuống đáy hộp rồi nằm yên ở đó', 'It falls to the bottom of the box and stays'), feedback: q('Khói hương bay lên chứ không rơi xuống. Không có nến thì khói không bị kéo vào hộp.', 'Incense smoke rises; it does not fall. With no candle, it is not pulled into the box.') }
            ],
            explain: q('Không khí chỉ chuyển động khi có chỗ nóng, chỗ lạnh hơn. Tắt nến thì dòng không khí dừng lại.', 'Air only moves when one place is warmer than another. Blow out the candle and the flow stops.') },

          { id: 'p-help-harm', type: 'classify', kind: 'explain',
            prompt: q('Việc nào gió giúp ích, việc nào gió gây hại?', 'When does wind help, and when does it do harm?'),
            buckets: [ { id: 'help', label: q('Gió giúp ích', 'Wind helps') }, { id: 'harm', label: q('Gió gây hại', 'Wind does harm') } ],
            items: [
              { text: q('Phơi quần áo mau khô', 'Dries washing fast'), bucket: 'help', feedback: q('Đúng rồi, gió nhẹ mang hơi nước đi nên quần áo mau khô.', 'Yes, a light wind carries the water vapour away.') },
              { text: q('Đẩy thuyền buồm chạy', 'Pushes a sailing boat'), bucket: 'help', feedback: q('Chuẩn rồi, gió thổi căng buồm giúp thuyền chạy.', 'Yes, the wind fills the sail and the boat moves.') },
              { text: q('Quay tua-bin điện gió', 'Turns a wind turbine'), bucket: 'help', feedback: q('Chính xác, gió quay cánh quạt để làm ra điện.', 'Yes, the wind turns the blades to make electricity.') },
              { text: q('Làm đổ cây, gãy cành', 'Knocks down trees'), bucket: 'harm', feedback: q('Đúng vậy, gió mạnh và bão dễ làm đổ cây.', 'Yes, strong winds and storms knock trees down.') },
              { text: q('Tốc mái nhà', 'Tears off roofs'), bucket: 'harm', feedback: q('Phải rồi, bão có thể tốc mái nhà nên cần chằng chống nhà cửa.', 'Yes, storms can tear off roofs, so houses must be tied down.') },
              { text: q('Làm sóng to, lật thuyền', 'Makes big waves that tip boats'), bucket: 'harm', feedback: q('Đúng, khi có bão thuyền không được ra biển.', 'Yes, that is why boats must stay off the sea in a storm.') }
            ],
            explain: q('Gió nhẹ có ích. Gió mạnh và bão gây hại.', 'A light wind is useful. Strong winds and storms do harm.') },

          { id: 'p-connect', type: 'mcq', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 476\" role=\"img\" aria-label=\"Sơ đồ nối không khí duy trì sự cháy ở bài trước với luồng khí đối lưu trong hộp hai ống\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Bài trước: Úp cốc lên nến</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Earlier: Jar over candle</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">Hết khí mới → nến tắt</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"130\" font-size=\"19\">No fresh air → candle goes out</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"162\" font-size=\"22\">Sự cháy cần không khí liên tục</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"185\" font-size=\"18\">Burning needs fresh air supply</text></g><path d=\"M200,209 L200,237 M193,228 L200,237 L207,228\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"243\" width=\"372\" height=\"219\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"277\" font-size=\"22\">Hộp có hai ống thông nhau</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"300\" font-size=\"18\">Box with two chimneys</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"334\" font-size=\"24\">Khí nóng lên → khí mát ùa</text><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"364\" font-size=\"24\">vào</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"389\" font-size=\"19\">Warm air rises → cool air rushes in</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"421\" font-size=\"22\">Tạo dòng gió nuôi ngọn nến</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"444\" font-size=\"18\">Convection draft keeps flame lit</text></g></svg>", alt: {"vi":"Nhờ hai ống thông nhau, không khí nóng bốc lên kéo không khí mát tràn vào tạo thành gió và cung cấp khí cho nến cháy.","en":"With two chimneys, warm air rises and draws cool air in, creating wind that feeds the candle flame."} },
            prompt: q('Ở bài trước, úp cốc lên nến thì nến tắt. Trong hộp hai ống, nến vẫn cháy đều. Vì sao?', 'In the last lesson, a candle under a glass went out. In the two-chimney box the candle keeps burning. Why?'),
            options: [
              { text: q('Không khí mới tràn vào, mang oxygen', 'Fresh air flows in with oxygen'), correct: true, feedback: q('Đúng lắm. Dòng không khí lạnh hơn tràn vào ống kia, mang khí oxygen mới tới cho nến.', 'Yes. Cooler air keeps flowing in through the other chimney, bringing fresh oxygen to the candle.') },
              { text: q('Hộp to nên oxygen không bao giờ hết', 'The box is big, so oxygen never runs out'), feedback: q('Hộp kín thì oxygen cũng sẽ cạn như trong cốc. Nến cháy đều là nhờ không khí mới tràn vào qua ống.', 'In a closed box the oxygen would run low, as in the glass. The candle keeps burning because fresh air comes in.') },
              { text: q('Nến trong hộp không cần khí oxygen', 'A candle in a box needs no oxygen'), feedback: q('Nến nào cháy cũng cần khí oxygen. Ở đây, không khí mới mang oxygen vào liên tục.', 'Every burning candle needs oxygen. Here the fresh air keeps bringing it in.') }
            ],
            explain: q('Sự cháy cần khí oxygen. Không khí chuyển động mang oxygen mới tới cho nến.', 'Burning needs oxygen. Moving air keeps bringing fresh oxygen to the candle.') },

          { id: 'p-ash', type: 'mcq', kind: 'predict',
            prompt: q('Bếp củi đang cháy, tàn tro nhẹ bay lên cao. Vì sao?', 'A wood stove is burning, and light ash floats up high. Why?'),
            options: [
              { text: q('Không khí nóng bay lên, mang tro theo', 'Warm air rises and carries the ash'), correct: true, feedback: q('Đúng rồi, lửa làm không khí phía trên nóng lên. Không khí nóng bay lên, kéo theo tàn tro nhẹ.', 'Yes. The fire warms the air above it. The warm air rises and carries the light ash up.') },
              { text: q('Gió trên cao thổi xuống đẩy tro lên', 'Wind from above blows the ash up'), feedback: q('Gió thổi xuống thì tro phải bị ép xuống chứ. Tro bay lên vì không khí nóng trên bếp bay lên.', 'Wind blowing down would push the ash down. The ash rises because the warm air above the stove rises.') },
              { text: q('Không khí nóng đi xuống, tro nổi lên', 'Warm air sinks and the ash floats up'), feedback: q('Không khí nóng không đi xuống mà bay lên. Chính dòng không khí nóng đó mang tro lên cao.', 'Warm air does not sink; it rises. That rising warm air carries the ash up.') }
            ],
            explain: q('Chỗ có lửa, không khí nóng bay lên và mang theo khói, tro.', 'Above a fire, warm air rises and carries smoke and ash with it.') }
        ]
      },

      apply: {
        intro: q('Gió có quanh con mỗi ngày, lúc nhẹ, lúc mạnh. Con thử trả lời nhé.', 'Wind is around you every day, sometimes light, sometimes strong. Try these.'),
        figure: { svg: picTied,
          alt: q('Ngôi nhà buộc 4 sợi dây xuống cọc và chèn 3 bao cát trên mái.', 'A house tied to stakes with 4 ropes, with 3 sandbags on the roof.'),
          caption: q('Ngôi nhà đã chằng chống trước khi bão đến.', 'A house tied down before the storm.') },
        questions: [
          { id: 'a-forecast', type: 'mcq', kind: 'real-world',
            prompt: q('Đài báo cơn bão sắp vào. Trước khi bão đến, nhà con nên làm gì?', 'The radio says a storm is coming. What should your family do before it arrives?'),
            options: [
              { text: q('Chằng nhà, chuẩn bị đèn pin, nước', 'Tie down the house, get a torch, water'), correct: true, feedback: q('Rất đúng. Chằng chống nhà cửa và chuẩn bị sẵn đồ cần thiết giúp cả nhà an toàn.', 'Yes. Tying down the house and getting things ready keeps the family safe.') },
              { text: q('Ra bờ biển xem sóng to cho biết', 'Go to the beach to see the big waves'), feedback: q('Khi có bão, bờ biển có sóng lớn và gió rất mạnh, cực kì nguy hiểm. Cần ở trong nhà cho an toàn.', 'In a storm the beach has huge waves and very strong wind. It is very dangerous; stay safe indoors.') },
              { text: q('Cứ đi chơi xa như ngày thường', 'Go on a long trip as usual'), feedback: q('Bão sắp đến thì không nên đi xa. Nhà con cần chuẩn bị sẵn và ở trong nhà cho an toàn.', 'With a storm coming, do not travel far. Get ready and stay safe at home.') }
            ],
            explain: q('Nghe dự báo, chằng chống nhà, chuẩn bị đèn pin, nước uống, rồi ở trong nhà.', 'Listen to the forecast, tie down the house, get a torch and water ready, then stay indoors.') },

          { id: 'a-glass', type: 'mcq', kind: 'real-world',
            prompt: q('Khi có bão, vì sao con không nên đứng gần cửa kính?', 'In a storm, why should you not stand near a glass window?'),
            options: [
              { text: q('Kính có thể vỡ, mảnh kính bắn vào', 'The glass may break and hit you'), correct: true, feedback: q('Đúng vậy. Gió mạnh và cành cây bay có thể làm vỡ kính. Mảnh kính rất sắc.', 'Yes. Strong wind and flying branches can break the glass, and the pieces are very sharp.') },
              { text: q('Cửa kính làm cho gió mạnh thêm', 'Glass makes the wind stronger'), feedback: q('Cửa kính không làm gió mạnh thêm. Nguy hiểm là kính có thể vỡ, mảnh kính bắn vào người.', 'Glass does not make the wind stronger. The danger is that it can break and the pieces can hit you.') },
              { text: q('Đứng gần cửa kính sẽ bị cảm lạnh', 'Standing near glass gives you a cold'), feedback: q('Lí do chính không phải bị lạnh. Gió bão có thể làm vỡ kính, mảnh kính rất sắc.', 'Catching a cold is not the main reason. Storm winds can break the glass, and the pieces are sharp.') }
            ],
            explain: q('Khi có bão, con ngồi xa cửa kính, ở chỗ chắc chắn trong nhà.', 'In a storm, sit far from glass in a safe part of the house.') },

          { id: 'a-dry', type: 'mcq', kind: 'real-world',
            prompt: q('Mẹ phơi quần áo ở chỗ thoáng gió. Vì sao quần áo mau khô hơn?', 'Mum hangs the washing where there is a breeze. Why does it dry faster?'),
            options: [
              { text: q('Gió mang hơi nước đi chỗ khác', 'The wind carries the water vapour away'), correct: true, feedback: q('Chuẩn luôn. Gió đưa hơi nước đi, nước trong quần áo bay hơi nhanh hơn.', 'Right. The wind carries the vapour away, so the water in the clothes evaporates faster.') },
              { text: q('Gió vắt hết nước ra khỏi quần áo', 'The wind squeezes the water out'), feedback: q('Gió không vắt được quần áo. Gió đưa hơi nước đi chỗ khác nên nước bay hơi nhanh hơn.', 'Wind cannot wring clothes. It carries the vapour away, so water evaporates faster.') },
              { text: q('Gió làm quần áo nóng như lửa', 'The wind makes the clothes hot like fire'), feedback: q('Gió nhẹ còn làm mát chứ không làm nóng. Quần áo khô nhanh vì gió mang hơi nước đi.', 'A light wind cools things down. The clothes dry fast because the wind carries the vapour away.') }
            ],
            explain: q('Gió nhẹ giúp nước bay hơi nhanh, nên quần áo phơi chỗ thoáng gió mau khô.', 'A light wind helps water evaporate, so washing dries faster in a breeze.') }
        ],
        mission: q('Ngày có gió nhẹ, con buộc một dải ni-lông vào đầu que rồi cầm ra sân. Dải ni-lông bay về phía nào? Gió nhẹ hay mạnh? Không làm khi có gió mạnh hay bão nhé.', 'On a day with a light wind, tie a plastic strip to a stick and take it outside. Which way does the strip fly? Is the wind light or strong? Do not do this in a strong wind or a storm.')
      },

      review: {
        cards: [
          { id: 'what-wind', front: q('Gió là gì?', 'What is wind?'),
            back: q('Gió là không khí chuyển động.', 'Wind is moving air.') },
          { id: 'box-smoke', front: q('Nến dưới ống A, hương ở ống B. Khói đi thế nào?', 'Candle under A, incense at B. Where does the smoke go?'),
            back: q('Khói bị hút vào ống B, chạy qua hộp rồi bay ra ở ống A.', 'It is drawn into B, goes across the box and comes out of A.'),
            figure: { svg: picSmoke, alt: q('Khói vào ống B, ra ống A phía trên nến.', 'Smoke in at B, out of A above the candle.') } },
          { id: 'hot-air', front: q('Không khí nóng đi lên hay đi xuống?', 'Does warm air go up or down?'),
            back: q('Đi lên. Không khí lạnh hơn tràn tới thế chỗ.', 'Up. Cooler air flows in to take its place.') },
          { id: 'which-way', front: q('Không khí chuyển động từ chỗ nào đến chỗ nào?', 'Air moves from where to where?'),
            back: q('Từ chỗ lạnh hơn đến chỗ nóng hơn.', 'From a cooler place to a warmer place.') },
          { id: 'tree-myth', front: q('Bạn nói “cây đung đưa tạo ra gió”. Đúng không?', 'A friend says “swaying trees make wind”. Is that right?'),
            back: q('Chưa đúng. Gió làm cây đung đưa. Lặng gió thì cây đứng yên.', 'No. Wind makes trees sway. With no wind, trees stand still.') },
          { id: 'wind-help', front: q('Con kể vài việc có ích của gió nhẹ.', 'Name some ways a light wind helps.'),
            back: q('Phơi quần áo mau khô, làm mát, đẩy thuyền buồm, quay cối xay gió, làm ra điện gió.', 'Drying washing, cooling us, pushing sails, turning windmills, making wind power.') },
          { id: 'storm-harm', front: q('Bão gây hại gì?', 'What harm can a storm do?'),
            back: q('Làm đổ cây, tốc mái nhà, mưa to gây ngập lụt.', 'It knocks down trees, tears off roofs and brings floods.'),
            figure: { svg: picStorm, alt: q('Trời bão làm cây cong rạp, mái nhà bị tốc.', 'Storm: a bent tree and a roof torn off.') } },
          { id: 'storm-safe', front: q('Khi có bão, con cần làm gì?', 'What should you do in a storm?'),
            back: q('Ở trong nhà, tránh xa cửa kính, cây to, cột điện và nghe lời người lớn.', 'Stay indoors, away from glass, big trees and power poles, and listen to adults.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("s4-wind", [
 {
  "q": "p-error",
  "img": "tree-swaying-in-breeze",
  "h": 225,
  "alt": {
   "vi": "Một cây xanh trên bãi cỏ có cành lá nghiêng đung đưa sang một bên trong gió, vài chiếc lá xanh bay nhẹ.",
   "en": "A leafy green tree on a grassy meadow with branches swaying to one side in a breezy wind and a few leaves drifting."
  }
 },
 {
  "q": "p-ash",
  "img": "wood-stove-rising-ash",
  "h": 225,
  "alt": {
   "vi": "Một bếp củi quê Việt Nam đang cháy lửa ấm áp với những mẩu tàn tro xám nhẹ bay bổng lên cao phía trên.",
   "en": "A rustic Vietnamese wood-burning stove with a warm glowing fire and tiny light gray ash flecks drifting gently upward."
  }
 },
 {
  "q": "a-forecast",
  "img": "family-listening-storm-radio",
  "h": 225,
  "alt": {
   "vi": "Một gia đình Việt Nam ngồi cùng nhau trong phòng khách lắng nghe chiếc đài nhỏ trên bàn gỗ khi ngoài cửa sổ mây xám kéo tới.",
   "en": "A Vietnamese family sitting together in a living room beside a small radio on a wooden table as dark clouds gather outside."
  }
 },
 {
  "q": "a-glass",
  "img": "stormy-rain-against-window",
  "h": 225,
  "alt": {
   "vi": "Góc nhìn từ trong nhà ra ô cửa kính lớn đóng kín có nước mưa chảy dọc kính và cành cây ngoài trời nghiêng mạnh trong gió bão.",
   "en": "An indoor view toward a large closed glass window with heavy rain running down the panes and tree branches bending outside."
  }
 },
 {
  "q": "a-dry",
  "img": "fluttering-clothes-sunny-breeze",
  "h": 225,
  "alt": {
   "vi": "Ba chiếc áo nhiều màu phơi ngay ngắn trên dây ngoài sân nắng Việt Nam đang tung bay phấp phới trong gió.",
   "en": "Three colorful cotton shirts hanging on an outdoor clothesline fluttering briskly in a sunny breeze across an open yard."
  }
 },
 {
  "at": "steps.apply.figure",
  "img": "braced-house-roof-sandbags",
  "h": 225,
  "alt": {
   "vi": "Một ngôi nhà cấp bốn ở nông thôn Việt Nam có ba bao cát chèn trên mái và bốn sợi dây thừng buộc chặt mái xuống cọc gỗ.",
   "en": "A Vietnamese countryside house with three sandbags on its roof and sturdy ropes tying the roof edges down to wooden ground stakes."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
