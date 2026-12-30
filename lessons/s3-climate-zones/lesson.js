/* [Opus] s3-climate-zones - TNXH 3 (Trái Đất và bầu trời): the Earth, the globe and the five climate zones.
 * Grade 3: short sentences, pictures first. Knowledge and simple explanations follow CK-12 Science for Utah SEEd,
 * grade 3, 3.1.2 Climate Patterns (climate = the usual weather of a place over many years; tropical climates around
 * the equator, polar climates near the poles); the topic and the zone names follow TNXH 3 (1 đới nóng, 2 đới ôn hoà,
 * 2 đới lạnh). All text and drawings are original. Drawings come from the widget's string kit so they match the globe.
 * Sister lesson: s3-day-night (same Earth colours, Sun on the left).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var M = KL.widgets['s3-climate-zones/globe'].model, D = M.draw, C = D.C;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', AMBER = '#f59e0b';
  var HOT = C.zoneInk.hot, TEMP = C.zoneInk.temperate, COLD = C.zoneInk.cold;

  function pic(inner, h) { return KL.svg.card(inner, h || 220); }
  function LB(c, s) { return { size: s || 22, weight: 800, fill: c || INK }; }
  var halo = D.halo, art = D.art, n1 = function (v) { return +v.toFixed(1); };
  function line(x1, y1, x2, y2, c, dash) { return '<line x1="' + n1(x1) + '" y1="' + n1(y1) + '" x2="' + n1(x2) + '" y2="' + n1(y2) + '" stroke="' + (c || MUTED) + '" stroke-width="3"' + (dash ? ' stroke-dasharray="6 5"' : '') + ' stroke-linecap="round"/>'; }
  function capsIce(g) {   // white polar ice on a plain Earth (drawn to about 63 degrees so it shows)
    var a = 63, w = g.R * Math.cos(a * Math.PI / 180), s = '';
    [[90, a], [-a, -90]].forEach(function (b) {
      s += '<path d="' + D.bandPath(b[0], b[1], g) + '" fill="#f8fafc" stroke="#60a5fa" stroke-width="2"/>';
    });
    return s + '<circle cx="' + g.cx + '" cy="' + g.cy + '" r="' + g.R + '" fill="none" stroke="' + C.rim + '" stroke-width="4"/>';
  }
  function searchUrl(q) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q); }

  /* ---------- hook: the same Sun, a cold pole and a hot equator ---------- */
  var gHook = { cx: 165, cy: 125, R: 95 };
  var figHook = pic(D.sun(30, 125, 17) +
    [-50, 0, 50].map(function (dy) { var x = gHook.cx - Math.sqrt(gHook.R * gHook.R - dy * dy); return D.arrow(58, gHook.cy + dy, x - 4, gHook.cy + dy, AMBER, 4); }).join('') +
    D.earth(gHook.cx, gHook.cy, gHook.R, { equator: true }) + capsIce(gHook) +
    line(gHook.cx + 8, gHook.cy - gHook.R - 2, 280, 34, COLD, true) + line(gHook.cx + gHook.R + 4, gHook.cy, 282, 140, HOT, true) +
    T(338, 34, 'Cực Bắc', 'North Pole', LB(COLD)) + T(338, 84, 'rất lạnh', 'very cold', LB(COLD)) +
    T(338, 140, 'Xích đạo', 'Equator', LB(HOT)) + T(338, 190, 'rất nóng', 'very hot', LB(HOT)), 230);

  /* ---------- chain 1: the Earth and the globe ---------- */
  var picGlobeModel = pic(D.earth(95, 100, 72) +
    D.arrow(180, 118, 232, 118, MUTED, 5) + T(206, 74, 'thu nhỏ', 'smaller', LB(MUTED)) +
    '<path d="M' + 300 + ',' + 40 + ' A52,52 0 0 1 ' + 300 + ',' + 144 + '" fill="none" stroke="#a16207" stroke-width="5"/>' +
    '<line x1="300" y1="144" x2="300" y2="168" stroke="#a16207" stroke-width="6"/><ellipse cx="300" cy="172" rx="34" ry="8" fill="#ca8a04" stroke="#a16207" stroke-width="3"/>' +
    D.earth(300, 92, 44) +
    T(95, 200, 'Trái Đất', 'the Earth', LB(INK)) + T(300, 208, 'quả địa cầu', 'a globe', LB(INK)), 240);
  var gEq = { cx: 165, cy: 120, R: 85 };
  var picEquator = pic(D.earth(gEq.cx, gEq.cy, gEq.R, { equator: true, poles: true }) +
    line(gEq.cx + 8, gEq.cy - gEq.R, 262, 34, INK, true) + T(320, 40, 'cực Bắc', 'North Pole', LB(INK)) +
    line(gEq.cx + 8, gEq.cy + gEq.R, 262, 206, INK, true) + T(320, 212, 'cực Nam', 'South Pole', LB(INK)) +
    T(320, 126, 'xích đạo', 'equator', LB(RED)), 250);
  var gHalf = { cx: 128, cy: 120, R: 88 };
  var picHalves = pic(D.globe({ cx: gHalf.cx, cy: gHalf.cy, R: gHalf.R, halves: true, poles: true }) +
    T(303, 62, 'bán cầu Bắc', 'Northern Hemisphere', LB('#1d4ed8')) + T(303, 126, 'xích đạo', 'equator', LB(RED)) + T(303, 192, 'bán cầu Nam', 'Southern Hemisphere', LB('#a16207')), 240);

  /* ---------- chain 2: why it is hot at the equator and cold near the poles ---------- */
  // left: 3 sunbeams 25 apart straight down -> patch 50 long; right: the same 3 beams at 35 degrees -> patch 25 / sin 35 ~ 43.6 apart, 87 long
  var GROUND = 170, SL = 35 * Math.PI / 180, sp = 25 / Math.sin(SL);
  var straight = [60, 85, 110].map(function (x) { return D.arrow(x, 62, x, GROUND - 4, AMBER, 4); }).join('');
  var slanted = [0, 1, 2].map(function (i) {
    var hx = 285 + i * sp, rise = 90, sx = hx - rise / Math.tan(SL);
    var ex = hx - 4 * Math.cos(SL), ey = GROUND - 4 * Math.sin(SL);
    return D.arrow(sx, GROUND - rise, ex, ey, AMBER, 4);
  }).join('');
  var slantInner = '<rect x="0" y="' + GROUND + '" width="400" height="20" fill="#d9f99d"/><line x1="0" y1="' + GROUND + '" x2="400" y2="' + GROUND + '" stroke="#65a30d" stroke-width="3"/>' +
    '<line x1="140" y1="16" x2="140" y2="' + (GROUND - 6) + '" stroke="#cbd5e1" stroke-width="3" stroke-dasharray="6 6"/>' +
    D.sun(85, 30, 13) + straight + '<line x1="60" y1="' + GROUND + '" x2="110" y2="' + GROUND + '" stroke="#ea580c" stroke-width="10" stroke-linecap="round"/>' +
    D.sun(162, 52, 13) + slanted + '<line x1="285" y1="' + GROUND + '" x2="' + n1(285 + 2 * sp) + '" y2="' + GROUND + '" stroke="#fdba74" stroke-width="10" stroke-linecap="round"/>' +
    T(85, 214, 'thẳng', 'straight', LB('#c2410c')) + T(330, 214, 'xiên', 'slanted', LB('#c2410c'));
  var picSlant = pic(slantInner, 240);

  var gBeam = { cx: 255, cy: 122, R: 105 };
  var picBeams = pic(D.sun(26, 122, 14) + D.earth(gBeam.cx, gBeam.cy, gBeam.R, { equator: true }) +
    D.beamOnGlobe(gBeam, 0, 13, 50) + D.beamOnGlobe(gBeam, 56, 13, 50, { patch: '#fdba74' }) +
    halo(232, 129, 'thẳng', 'straight', LB('#c2410c')) + halo(262, 62, 'xiên', 'slanted', LB('#c2410c')), 240);

  var gTh = { cx: 150, cy: 125, R: 95 };
  var picThermos = pic(D.earth(gTh.cx, gTh.cy, gTh.R, { equator: true }) + capsIce(gTh) +
    line(gTh.cx + 6, gTh.cy - gTh.R, 312, 44, COLD, true) + line(gTh.cx + gTh.R + 4, gTh.cy, 312, 122, HOT, true) + line(gTh.cx + 6, gTh.cy + gTh.R, 312, 198, COLD, true) +
    D.thermo(330, 18, 46, 0.15, '#3b82f6') + D.thermo(330, 96, 46, 0.92, RED) + D.thermo(330, 172, 46, 0.15, '#3b82f6') +
    T(374, 46, 'lạnh', 'cold', LB(COLD)) + T(374, 124, 'nóng', 'hot', LB(HOT)) + T(374, 202, 'lạnh', 'cold', LB(COLD)), 250);

  /* ---------- chain 3: the five zones ---------- */
  var gZ = { cx: 140, cy: 130, R: 100 };
  function zoneLabels(g, x, ys) {
    var pts = { 'cold-n': 78, 'temp-n': 45, hot: 0, 'temp-s': -45, 'cold-s': -78 }, s = '';
    M.ORDER.forEach(function (id, i) {
      var z = M.zone(id), p = D.rimAt(pts[id], g, 'R'), k = M.KINDS[z.kind];
      s += line(p.x + 3, p.y, x - 8, ys[i] - 6, C.zoneLine[z.kind]) + T(x, ys[i], k.name.vi, k.name.en, { size: 22, weight: 800, fill: C.zoneInk[z.kind], anchor: 'start' });
    });
    return s;
  }
  var picZones = pic(D.globe({ cx: gZ.cx, cy: gZ.cy, R: gZ.R }) + zoneLabels(gZ, 250, [28, 80, 136, 190, 244]), 274);
  function hiGlobe(hi) { return D.globe({ cx: 110, cy: 112, R: 88, hi: hi }); }
  var picHot = pic(hiGlobe('hot') + art('coconut', 262, 96, 1.15) + art('elephant', 344, 120, 0.85) +
    T(300, 200, 'nóng quanh năm', 'hot all year', LB(HOT)), 230);
  function tile(x, y, inner) { return '<rect x="' + x + '" y="' + y + '" width="66" height="66" rx="12" fill="#ffffff" stroke="#86efac" stroke-width="3"/>' + inner; }
  var flower = function (x, y) {
    var s = '';
    for (var i = 0; i < 5; i++) { var a = i * 2 * Math.PI / 5; s += '<circle cx="' + n1(x + Math.cos(a) * 10) + '" cy="' + n1(y + Math.sin(a) * 10) + '" r="8" fill="#f9a8d4" stroke="#db2777" stroke-width="1.5"/>'; }
    return s + '<circle cx="' + x + '" cy="' + y + '" r="6" fill="#facc15"/>';
  };
  var picTemp = pic(hiGlobe('temperate') +
    tile(232, 22, flower(265, 55)) + tile(308, 22, D.sun(341, 55, 12)) + tile(232, 98, art('maple', 265, 128, 0.62)) + tile(308, 98, D.snowflake(341, 131, 20)) +
    T(305, 200, 'có bốn mùa', 'four seasons', LB(TEMP)), 230);
  var picCold = pic(hiGlobe('cold') + capRing({ cx: 110, cy: 112, R: 88 }, true) + capRing({ cx: 110, cy: 112, R: 88 }, false) + D.arrow(222, 18, 152, 26, COLD, 4) + D.arrow(222, 206, 152, 198, COLD, 4) + D.ice(300, 132, 160) + D.snowflake(262, 64, 16) + D.snowflake(318, 40, 20) + D.snowflake(364, 84, 14) +
    D.thermo(300, 74, 40, 0.1, '#3b82f6') + T(300, 196, 'băng tuyết', 'ice and snow', LB(COLD)), 230);
  var BAR_H = 54, KIND_OF = M.ORDER.map(function (id) { return M.zone(id).kind; });
  var picCount = pic(KIND_OF.map(function (k, i) {
    var y = 14 + i * BAR_H;
    return '<rect x="20" y="' + y + '" width="230" height="' + (BAR_H - 4) + '" rx="10" fill="' + C.zone[k] + '" stroke="' + C.zoneLine[k] + '" stroke-width="2.5"/>' +
      T(135, y + 22, M.KINDS[k].name.vi, M.KINDS[k].name.en, { size: 22, weight: 800, fill: C.zoneInk[k] });
  }).join('') + '<path d="M266,16 Q282,16 282,40 L282,128 Q282,148 296,148 Q282,148 282,168 L282,260 Q282,282 266,282" fill="none" stroke="' + MUTED + '" stroke-width="4"/>' +
    T(345, 158, '5 đới', '5 zones', LB(INK, 30)), 300);

  /* ---------- chain 4: animals and Viet Nam ---------- */
  /* dashed ring around a polar cap (the cold zones are thin slices when the globe is seen from the side) */
  function capRing(g, north) {
    var w = g.R * Math.cos(M.POLAR * Math.PI / 180) + 14, y = north ? g.cy - g.R + 4 : g.cy + g.R - 4;
    return '<ellipse cx="' + g.cx + '" cy="' + y + '" rx="' + n1(w) + '" ry="14" fill="none" stroke="' + COLD + '" stroke-width="3" stroke-dasharray="6 5"/>';
  }
  function miniGlobe(hi) { var g = { cx: 90, cy: 112, R: 74 }; return D.globe({ cx: g.cx, cy: g.cy, R: g.R, hi: hi }) + capRing(g, hi === 'cold-n'); }
  /* picture drawn by Z-Image Turbo (img/ai/CREDITS.md): no words in it, labels stay SVG so VI/EN still switch */
  function photo(name, x, y, w, h) {
    return '<image href="img/ai/s3-climate-zones/' + name + '.jpg" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" preserveAspectRatio="xMidYMid meet"/>';
  }
  /** a question picture: the whole 16:9 image, nothing drawn over it */
  function photoCard(name, viAlt, enAlt) {
    return { svg: '<svg viewBox="0 0 400 225" xmlns="http://www.w3.org/2000/svg">' + photo(name, 0, 0, 400, 225) + '</svg>', alt: { vi: viAlt, en: enAlt } };
  }
  var picBear = pic(miniGlobe('cold-n') + D.arrow(118, 40, 196, 60, COLD, 4) + photo('bear', 200, 4, 192, 160) +
    T(290, 190, 'quanh Bắc Cực', 'around the North Pole', LB(COLD)), 230);
  var picPenguin = pic(miniGlobe('cold-s') + D.arrow(118, 184, 196, 160, COLD, 4) + photo('penguin', 200, 4, 192, 160) +
    T(292, 196, 'quanh Nam Cực', 'around the South Pole', LB(COLD)), 230);
  var gVN = { cx: 150, cy: 125, R: 105 };
  var vnC = D.vnCentre(gVN);
  var vnInner = D.globe({ cx: gVN.cx, cy: gVN.cy, R: gVN.R, vn: true }) +
    '<circle cx="' + n1(vnC.x) + '" cy="' + n1(vnC.y) + '" r="22" fill="none" stroke="' + RED + '" stroke-width="3.5" stroke-dasharray="6 5"/>' +
    line(vnC.x + 22, vnC.y, 268, 70, RED) + T(326, 76, 'Việt Nam', 'Viet Nam', LB(RED)) +
    line(gVN.cx + gVN.R + 2, gVN.cy + 20, 268, 160, HOT) + T(326, 166, 'đới nóng', 'hot zone', LB(HOT));
  var picVN = pic(vnInner, 250);
  var COOL = [12, 1, 2];
  var picHanoi = pic(T(200, 28, 'Hà Nội, 12 tháng', 'Ha Noi, 12 months', LB(INK)) +
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function (m, i) {
      var x = 22 + (i % 6) * 60, y = 62 + Math.floor(i / 6) * 56, cool = COOL.indexOf(m) >= 0;
      return '<rect x="' + x + '" y="' + y + '" width="52" height="50" rx="10" fill="' + (cool ? '#bfdbfe' : '#fdba74') + '" stroke="' + (cool ? '#2563eb' : '#c2410c') + '" stroke-width="2.5"/>' +
        T(x + 26, y + 33, String(m), String(m), { size: 24, weight: 800, fill: cool ? '#1e3a8a' : '#7c2d12' });
    }).join('') +
    '<rect x="40" y="180" width="26" height="22" rx="6" fill="#bfdbfe" stroke="#2563eb" stroke-width="2"/>' + T(78, 198, 'rét', 'chilly', { size: 22, weight: 800, fill: '#1e3a8a', anchor: 'start' }) +
    '<rect x="196" y="180" width="26" height="22" rx="6" fill="#fdba74" stroke="#c2410c" stroke-width="2"/>' + T(234, 198, 'ấm, nóng', 'warm, hot', { size: 22, weight: 800, fill: '#7c2d12', anchor: 'start' }), 240);

  /* key point: the polar bear at the top, the penguin at the bottom, far apart */
  var gAP = { cx: 200, cy: 140, R: 82 };
  var picPoles = pic(D.globe({ cx: gAP.cx, cy: gAP.cy, R: gAP.R }) + art('polar-bear', 194, gAP.cy - gAP.R - 19, 1) + art('penguin', 200, gAP.cy + gAP.R + 26, 0.92) +
    T(72, 62, 'phía bắc', 'north', LB(COLD)) + T(72, 232, 'phía nam', 'south', LB(COLD)), 286);

  /* ---------- summary map ---------- */
  /* ---------- Added 11/12/2026 (Tự soạn theo SGK Tự nhiên và Xã hội 3 (Kết nối tri thức), Bài 27; words and picture our own) ---------- */
  /* apply, after a-pack: the same tree in four panels (spring flowers, warm summer sun, red autumn leaves, winter snow).
   * No zone name, no globe, no polar bear or penguin: the picture only shows the seasons and asks "Đới nào?". */
  var picSeasons = (function () {
    function trunk(x) { return '<rect x="' + (x - 4) + '" y="78" width="8" height="30" rx="2" fill="#92400e"/>'; }
    function crown(x, c, k) { return '<g stroke="' + k + '" stroke-width="2" fill="' + c + '"><circle cx="' + (x - 13) + '" cy="66" r="13"/><circle cx="' + (x + 13) + '" cy="66" r="13"/><circle cx="' + x + '" cy="52" r="15"/><circle cx="' + x + '" cy="72" r="11"/></g>'; }
    function panel(i, inner, bg) { var x = 18 + i * 92; return '<g class="season"><rect x="' + x + '" y="14" width="84" height="106" rx="12" fill="' + (bg || '#fff') + '" stroke="#94a3b8" stroke-width="2"/>' + inner(x + 42) + '</g>'; }
    var s = '';
    s += panel(0, function (x) { return trunk(x) + crown(x, '#bbf7d0', '#16a34a') + [[x - 14, 60], [x + 10, 50], [x + 14, 72], [x - 4, 70]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5" fill="#f9a8d4" stroke="#db2777" stroke-width="1.5"/>'; }).join(''); });
    s += panel(1, function (x) { return D.sun(x + 24, 36, 7) + trunk(x) + crown(x, '#4ade80', '#15803d'); });
    s += panel(2, function (x) { return trunk(x) + crown(x, '#ef4444', '#9a3412') + '<path d="M' + (x + 22) + ' 96 l6 -4 l2 6Z M' + (x - 26) + ' 102 l6 -4 l2 6Z" fill="#f97316"/>'; });
    s += panel(3, function (x) {
      return '<path d="M' + x + ' 108 V64 M' + x + ' 82 L' + (x - 18) + ' 62 M' + x + ' 74 L' + (x + 18) + ' 54" stroke="#92400e" stroke-width="5" stroke-linecap="round" fill="none"/>' +
        '<path class="snow" d="M' + (x - 24) + ' 61 q6 -8 12 0 M' + (x + 12) + ' 53 q6 -8 12 0 M' + (x - 6) + ' 64 q6 -8 12 0" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none"/>' +
        '<rect class="snow" x="' + (x - 40) + '" y="102" width="80" height="16" rx="7" fill="#fff"/>' +
        D.snowflake(x - 24, 32, 7) + D.snowflake(x + 22, 30, 6);
    }, '#dbeafe');
    s += T(200, 160, 'Bốn mùa rõ rệt', 'Four clear seasons', LB(INK)) + T(200, 212, 'Đới nào?', 'Which zone?', LB('#ea580c'));
    return pic(s, 244);
  })();

  var figMap = (function () {
    var g = { cx: 200, cy: 172, R: 104 }, s = '<svg viewBox="0 0 400 640" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="640" rx="16" fill="#f8fafc"/>';
    s += '<g stroke="#94a3b8" stroke-width="3" fill="none"><path d="M140,250 L104,300"/><path d="M260,250 L296,300"/></g>';
    s += T(200, 28, 'Trái Đất: năm đới khí hậu', 'Earth: five climate zones', LB(INK));
    s += D.globe({ cx: g.cx, cy: g.cy, R: g.R, vn: true });
    var c = D.vnCentre(g);
    s += line(c.x + 6, c.y, 322, 104, RED) + T(346, 100, 'Việt Nam', 'Viet Nam', { size: 22, weight: 800, fill: RED });
    function cell(x, y, fill, stroke, inner, vi, en, ink) {
      return '<rect x="' + x + '" y="' + y + '" width="184" height="160" rx="14" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>' + inner +
        T(x + 92, y + 128, vi, en, { size: 22, weight: 800, fill: ink });
    }
    s += cell(12, 300, '#ffedd5', '#c2410c', art('coconut', 70, 356, 0.9) + art('elephant', 140, 368, 0.7), 'Đới nóng', 'Hot zone', HOT);
    s += cell(204, 300, '#dcfce7', '#15803d', art('maple', 262, 360, 0.85) + art('apple', 340, 360, 0.85), 'Đới ôn hoà', 'Temperate zone', TEMP);
    s += cell(12, 470, '#e0f2fe', '#2563eb', D.ice(104, 548, 150) + art('polar-bear', 100, 526, 0.9) + D.snowflake(36, 492, 10) + D.snowflake(176, 496, 10), 'Đới lạnh', 'Cold zone', COLD);
    var gb = { cx: 334, cy: 524, R: 40 };
    s += cell(204, 470, '#fef9c3', '#a16207', D.earth(gb.cx, gb.cy, gb.R, { equator: true }) + D.beamOnGlobe(gb, 0, 7, 214) + D.beamOnGlobe(gb, 50, 7, 214, { patch: '#fdba74' }),
      'Nắng xiên', 'Slanted sun', '#713f12');
    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 's3-climate-zones',
    version: 8,
    minutes: 20,
    summary: { vi: 'Cùng một Mặt Trời, sao xích đạo nóng còn hai cực đầy băng? Trái Đất có năm đới khí hậu.', en: 'Same Sun, so why is the equator hot and the poles icy? The Earth has five climate zones.' },

    terms: [
      { vi: 'Trái Đất', en: 'the Earth' },
      { vi: 'quả địa cầu', en: 'globe', note: { vi: 'mô hình thu nhỏ của Trái Đất', en: 'a small model of the Earth' } },
      { vi: 'đường xích đạo', en: 'equator', note: { vi: 'đường tưởng tượng ở giữa, cách đều hai cực', en: 'an imaginary line around the middle, halfway between the poles' } },
      { vi: 'cực Bắc', en: 'North Pole' },
      { vi: 'cực Nam', en: 'South Pole' },
      { vi: 'bán cầu Bắc', en: 'Northern Hemisphere' },
      { vi: 'bán cầu Nam', en: 'Southern Hemisphere' },
      { vi: 'khí hậu', en: 'climate', note: { vi: 'thời tiết thường gặp ở một nơi trong nhiều năm', en: 'the usual weather of a place over many years' } },
      { vi: 'đới khí hậu', en: 'climate zone' },
      { vi: 'đới nóng (nhiệt đới)', en: 'hot zone (tropics)' },
      { vi: 'đới ôn hoà (ôn đới)', en: 'temperate zone' },
      { vi: 'đới lạnh (hàn đới)', en: 'cold zone (polar zone)' }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Ngân Hà TV', verified: '2026-12-16',
        title: { vi: 'Vì sao xích đạo nóng, hai cực lạnh', en: 'Why the equator is hot and the poles are cold' },
        url: 'https://www.youtube.com/watch?v=LUCSnc6DEUk' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-16',
        title: { vi: 'Năm đới khí hậu và vị trí của Việt Nam', en: 'The five climate zones and where Viet Nam is' },
        url: 'https://www.youtube.com/watch?v=7qyqRDEhySo' },
      { kind: 'video', lang: 'vi', source: 'Ông Giáo Vlog', verified: '2026-12-16',
        title: { vi: 'Tìm xích đạo, cực Bắc, cực Nam trên quả địa cầu', en: 'Finding the equator and the poles on a globe' },
        url: 'https://www.youtube.com/watch?v=32_CB17kuVg' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: { vi: 'Các đới khí hậu cho thiếu nhi (tiếng Anh)', en: 'Climate zones for kids' },
        url: searchUrl('climate zones for kids equator poles') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: { vi: 'Con xem phim về Bắc Cực: băng tuyết trắng xoá, gấu trắng lông dày. Còn gần xích đạo thì nắng nóng quanh năm. Cùng một Mặt Trời chiếu xuống mà!', en: 'You watch a film about the Arctic: white ice and snow, polar bears with thick fur. Near the equator it is hot all year. Yet the same Sun shines on both!' },
        figure: { svg: figHook,
          alt: { vi: 'Mặt Trời bên trái chiếu nắng vào Trái Đất. Cực Bắc ở trên cùng phủ băng trắng, rất lạnh. Xích đạo ở giữa, rất nóng.', en: 'The Sun on the left shines on the Earth. The North Pole at the top is white with ice, very cold. The equator in the middle is very hot.' } },
        prompt: { vi: 'Vì sao gần hai cực lại lạnh như thế?', en: 'Why is it so cold near the two poles?' },
        options: [
          { text: { vi: 'Hai cực ở xa Mặt Trời hơn nhiều.', en: 'The poles are much further from the Sun.' } },
          { text: { vi: 'Nắng chiếu xiên, trải rộng ra nên yếu.', en: 'Slanted sun spreads out, so it is weak.' } },
          { text: { vi: 'Mặt Trời không chiếu tới hai cực.', en: 'The Sun never shines on the poles.' } }
        ],
        answer: 1,
        reveal: { vi: 'Mặt Trời ở rất xa, nên xích đạo và hai cực cách Mặt Trời gần như bằng nhau. Gần cực, nắng chiếu xiên. Cùng một chùm nắng trải ra chỗ rộng hơn, nên mỗi chỗ ít ấm hơn. Vì vậy gần cực rất lạnh.', en: 'The Sun is very far away, so the equator and the poles are almost the same distance from it. Near the poles, sunlight comes in slanted. The same beam of sunshine spreads over a bigger piece of ground, so each spot gets less warmth. That is why the poles are cold.' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Đây là quả địa cầu tô các đới khí hậu. Cực Bắc ở trên, cực Nam ở dưới. Đường đỏ nét đứt là xích đạo. Con chơi lần lượt 4 trò ở nút trên cùng nhé.', en: 'This is a globe coloured by climate zones. The North Pole is at the top, the South Pole at the bottom. The red dashed line is the equator. Play the 4 games with the buttons at the top.' },
        widget: 's3-climate-zones/globe',
        tasks: [
          { id: 'zones', auto: true, text: { vi: 'Trò 1: bấm đủ các đới trên địa cầu. Loại nào có hai đới giống hệt nhau?', en: 'Game 1: tap every zone on the globe. Which kinds come in pairs?' } },
          { id: 'sun', auto: true, text: { vi: 'Trò 2: đưa chùm nắng từ xích đạo lên gần cực. Vệt nắng dài ra hay ngắn lại?', en: 'Game 2: move the sunbeams from the equator to near a pole. Does the sunny patch get longer or shorter?' } },
          { id: 'home', auto: true, text: { vi: 'Trò 3: đưa 5 con vật về đúng đới của chúng.', en: 'Game 3: take the 5 animals back to their own zones.' } },
          { id: 'vietnam', auto: true, text: { vi: 'Trò 4: Việt Nam ở bán cầu nào, đới nào?', en: 'Game 4: which hemisphere and which zone is Viet Nam in?' } }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: { vi: 'Trái Đất là một quả cầu rất lớn. Ta xem nắng chiếu lên quả cầu ấy thế nào.', en: 'The Earth is a huge ball. Let us see how sunlight falls on that ball.' } },
          { type: 'chain', title: { vi: 'Trái Đất và quả địa cầu', en: 'The Earth and the globe' }, items: [
            { svg: picGlobeModel, alt: { vi: 'Bên trái là Trái Đất tròn như quả bóng. Mũi tên chỉ sang quả địa cầu nhỏ đặt trên chân đế.', en: 'On the left, the round Earth like a ball. An arrow points to a small globe on a stand.' },
              text: { vi: 'Trái Đất có dạng hình cầu. Quả địa cầu là mô hình thu nhỏ.', en: 'The Earth is shaped like a ball. A globe is a small model of it.' } },
            { svg: picEquator, alt: { vi: 'Trái Đất có cực Bắc ở trên, cực Nam ở dưới. Đường đỏ nét đứt ở giữa là xích đạo.', en: 'The Earth with the North Pole at the top and the South Pole at the bottom. The red dashed line around the middle is the equator.' },
              text: { vi: 'Xích đạo là đường tưởng tượng vòng quanh bụng Trái Đất.', en: 'The equator is an imaginary line circling the waist of the Earth.' } },
            { svg: picHalves, alt: { vi: 'Nửa trên Trái Đất tô xanh là bán cầu Bắc. Nửa dưới tô vàng là bán cầu Nam. Xích đạo ở giữa.', en: 'The top half of the Earth, in blue, is the Northern Hemisphere. The bottom half, in yellow, is the Southern Hemisphere. The equator is between them.' },
              text: { vi: 'Xích đạo chia đôi Trái Đất thành bán cầu Bắc và bán cầu Nam.', en: 'The equator splits the Earth in two: the Northern and the Southern Hemisphere.' } }
          ] },
          { type: 'check', question: { id: 'c-equator', type: 'mcq',
            prompt: { vi: 'Đường xích đạo nằm ở đâu trên quả địa cầu?', en: 'Where is the equator on a globe?' },
            options: [
              { text: { vi: 'Ở giữa, cách đều hai cực.', en: 'In the middle, halfway between the poles.' }, correct: true, feedback: { vi: 'Đúng. Xích đạo vòng quanh chỗ giữa, chia Trái Đất làm hai nửa bằng nhau.', en: 'Yes. The equator goes around the middle and splits the Earth into two equal halves.' } },
              { text: { vi: 'Ở trên cùng, chỗ cực Bắc.', en: 'At the very top, at the North Pole.' }, feedback: { vi: 'Trên cùng là cực Bắc, một điểm chứ không phải đường vòng. Xích đạo ở giữa, xa cực Bắc nhất.', en: 'The top is the North Pole, a point, not a line around. The equator is in the middle, as far from the North Pole as can be.' } },
              { text: { vi: 'Ở dưới cùng, chỗ cực Nam.', en: 'At the very bottom, at the South Pole.' }, feedback: { vi: 'Dưới cùng là cực Nam. Xích đạo nằm giữa hai cực, cách đều cả hai.', en: 'The bottom is the South Pole. The equator lies between the two poles, the same distance from each.' } }
            ],
            explain: { vi: 'Xích đạo ở giữa, cách đều cực Bắc và cực Nam.', en: 'The equator is in the middle, halfway between the North and South Poles.' } } },
          { type: 'chain', title: { vi: 'Vì sao gần xích đạo nóng, gần cực lạnh?', en: 'Why is it hot near the equator and cold near the poles?' }, items: [
            { svg: picSlant, alt: { vi: 'Bên trái: 3 tia nắng chiếu thẳng xuống đất, vệt sáng ngắn. Bên phải: cũng 3 tia nắng nhưng chiếu xiên, vệt sáng dài gần gấp đôi.', en: 'Left: 3 sunbeams shine straight down, making a short sunny patch. Right: the same 3 sunbeams come in slanted, making a patch almost twice as long.' },
              text: { vi: 'Chiếu thẳng, 3 tia nắng dồn vào chỗ nhỏ. Chiếu xiên, chúng trải rộng.', en: 'Shining straight down, 3 sunbeams crowd into a small spot. Slanted, they spread out.' } },
            { svg: picBeams, alt: { vi: 'Mặt Trời bên trái. Chùm nắng ở xích đạo chiếu gần như thẳng, vệt nắng ngắn. Chùm nắng giống hệt ở gần cực Bắc chiếu xiên, vệt nắng dài.', en: 'The Sun on the left. At the equator a beam of sunshine hits almost straight on: a short patch. The same beam near the North Pole hits at a slant: a long patch.' },
              text: { vi: 'Ở xích đạo nắng chiếu gần như thẳng. Gần hai cực, nắng chiếu xiên.', en: 'At the equator sunlight hits almost straight on. Near the poles it comes in slanted.' } },
            { svg: picThermos, alt: { vi: 'Trái Đất có ba nhiệt kế. Ở cực Bắc và cực Nam, nhiệt kế chỉ thấp vì lạnh. Ở xích đạo, nhiệt kế chỉ cao vì nóng.', en: 'The Earth with three thermometers. At the North and South Poles they read low: cold. At the equator it reads high: hot.' },
              text: { vi: 'Càng gần xích đạo càng nóng. Càng gần hai cực càng lạnh.', en: 'The closer to the equator, the hotter. The closer to the poles, the colder.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"Hai cực lạnh vì ở xa Mặt Trời."** Chưa đúng. Xích đạo và hai cực cách Mặt Trời gần bằng nhau. Cực lạnh vì nắng chiếu xiên.', en: '**"The poles are cold because they are far from the Sun."** Not true. The equator and the poles are about the same distance from the Sun. The poles are cold because the sunlight hits them at a slant.' } },
          { type: 'chain', title: { vi: 'Năm đới khí hậu', en: 'The five climate zones' }, items: [
            { svg: picZones, alt: { vi: 'Quả địa cầu tô năm dải màu từ trên xuống: đới lạnh, đới ôn hoà, đới nóng, đới ôn hoà, đới lạnh. Hai nửa giống nhau qua xích đạo.', en: 'A globe in five coloured bands from top to bottom: cold, temperate, hot, temperate, cold. The two halves match across the equator.' },
              text: { vi: 'Trái Đất có năm đới khí hậu, giống nhau hai bên xích đạo.', en: 'The Earth has five climate zones, matching on both sides of the equator.' } },
            { svg: picHot, alt: { vi: 'Dải giữa quả địa cầu tô màu cam là đới nóng. Bên cạnh có cây dừa và con voi.', en: 'The middle band of the globe, in orange, is the hot zone. Next to it are a coconut palm and an elephant.' },
              text: { vi: 'Đới nóng ở giữa, quanh xích đạo. Ở đó nóng quanh năm.', en: 'The hot zone is in the middle, around the equator. It is hot all year.' } },
            { svg: picTemp, alt: { vi: 'Hai dải màu xanh lá trên quả địa cầu là hai đới ôn hoà. Bên cạnh là bốn ô: hoa mùa xuân, nắng mùa hạ, lá đỏ mùa thu, bông tuyết mùa đông.', en: 'The two green bands on the globe are the temperate zones. Next to them are four boxes: spring flowers, summer sun, red autumn leaves, winter snow.' },
              text: { vi: 'Hai đới ôn hoà không quá nóng, không quá lạnh và có bốn mùa.', en: 'Two temperate zones: not too hot, not too cold, with four seasons.' } },
            { svg: picCold, alt: { vi: 'Hai chỏm trên cùng và dưới cùng của quả địa cầu là hai đới lạnh. Bên cạnh là tảng băng, bông tuyết và nhiệt kế chỉ rất thấp.', en: 'The top and bottom caps of the globe are the two cold zones. Next to them are ice, snowflakes and a thermometer reading very low.' },
              text: { vi: 'Hai đới lạnh ở quanh hai cực. Băng tuyết gần như quanh năm.', en: 'The two cold zones are around the poles. Ice and snow almost all year.' } },
            { svg: picCount, alt: { vi: 'Năm thanh màu xếp chồng: đới lạnh, đới ôn hoà, đới nóng, đới ôn hoà, đới lạnh. Ngoặc gộp lại thành năm đới.', en: 'Five coloured bars stacked: cold, temperate, hot, temperate, cold. A bracket groups them into five zones.' },
              text: { vi: 'Một đới nóng, hai đới ôn hoà, hai đới lạnh: năm đới.', en: 'One hot zone, two temperate zones, and two cold zones: five zones in all.' } }
          ] },
          { type: 'check', question: { id: 'c-count', type: 'mcq',
            prompt: { vi: 'Đếm cả hai bán cầu, Trái Đất có tất cả mấy đới khí hậu?', en: 'Counting both hemispheres, how many climate zones does the Earth have in all?' },
            options: [
              { text: { vi: 'Ba đới: nóng, ôn hoà, lạnh.', en: 'Three: hot, temperate, cold.' }, feedback: { vi: 'Có ba loại đới, nhưng đới ôn hoà và đới lạnh mỗi loại có hai, ở hai bán cầu. Nên tất cả là năm đới.', en: 'There are three kinds, but there are two temperate zones and two cold zones, one in each hemisphere. So there are five zones in all.' } },
              { text: { vi: 'Năm đới, đối xứng qua xích đạo.', en: 'Five, matching across the equator.' }, correct: true, feedback: { vi: 'Đúng. Một đới nóng ở giữa, mỗi bên xích đạo có một đới ôn hoà và một đới lạnh.', en: 'Yes. One hot zone in the middle; on each side of the equator, one temperate zone and one cold zone.' } },
              { text: { vi: 'Hai đới: một nóng, một lạnh.', en: 'Two: one hot, one cold.' }, feedback: { vi: 'Giữa nóng và lạnh còn có đới ôn hoà, không quá nóng, không quá lạnh. Và hai cực đều lạnh.', en: 'Between hot and cold there are temperate zones, not too hot and not too cold. And both poles are cold.' } }
            ],
            explain: { vi: 'Một đới nóng, hai đới ôn hoà và hai đới lạnh hợp lại thành năm đới.', en: 'One hot zone, two temperate zones, and two cold zones make five zones.' } } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Chỉ có 3 đới: nóng, ôn hoà, lạnh."** Chưa đủ. Đó là ba loại. Mỗi bán cầu có một đới ôn hoà và một đới lạnh, nên tất cả là năm đới.', en: '**"There are only 3 zones: hot, temperate, cold."** Not quite. Those are three kinds. Each hemisphere has its own temperate zone and its own cold zone, so there are five zones.' } },
          { type: 'chain', title: { vi: 'Con vật, cây cối và Việt Nam', en: 'Animals, plants and Viet Nam' }, items: [
            { svg: picBear, alt: { vi: 'Chỏm trên cùng của quả địa cầu có tô màu. Mũi tên chỉ tới gấu trắng đứng trên tảng băng quanh Bắc Cực.', en: 'The top cap of the globe is coloured. An arrow points to a polar bear standing on ice around the North Pole.' },
              text: { vi: 'Gấu trắng sống ở đới lạnh phía bắc, quanh Bắc Cực.', en: 'Polar bears live in the northern cold zone, around the North Pole.' } },
            { svg: picPenguin, alt: { vi: 'Chỏm dưới cùng của quả địa cầu có tô màu. Mũi tên chỉ tới hai chú chim cánh cụt trên băng quanh Nam Cực.', en: 'The bottom cap of the globe is coloured. An arrow points to two penguins on ice around the South Pole.' },
              text: { vi: 'Chim cánh cụt sống ở phía nam, nhiều nhất quanh Nam Cực.', en: 'Penguins live in the south, most of them around the South Pole.' } },
            { svg: picVN, alt: { vi: 'Quả địa cầu tô năm đới. Việt Nam tô đỏ, có vòng tròn đánh dấu, nằm trong dải màu cam của đới nóng, phía trên xích đạo.', en: 'A globe in five zones. Viet Nam is red, circled, inside the orange band of the hot zone, above the equator.' },
              text: { vi: 'Việt Nam nằm trong đới nóng, ở bán cầu Bắc.', en: 'Viet Nam is in the hot zone, in the Northern Hemisphere.' } },
            { svg: picHanoi, alt: { vi: 'Mười hai ô cho 12 tháng ở Hà Nội. Tháng 12, 1 và 2 màu xanh là rét. Chín tháng còn lại màu cam là ấm hoặc nóng.', en: 'Twelve boxes for the 12 months in Ha Noi. December, January and February are blue: chilly. The other nine months are orange: warm or hot.' },
              text: { vi: 'Hà Nội chỉ rét vài tháng. Việt Nam vẫn ở đới nóng.', en: 'Ha Noi is chilly for only a few months. Viet Nam is still in the hot zone.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"Gấu trắng và chim cánh cụt sống cùng nhau."** Không. Gấu trắng ở phía bắc, chim cánh cụt ở phía nam. Hai nơi ở hai đầu Trái Đất.', en: '**"Polar bears and penguins live together."** No. Polar bears live in the north, penguins in the south. They are at opposite ends of the Earth.' } },
          { type: 'check', question: { id: 'c-vietnam', type: 'mcq',
            prompt: { vi: 'Miền Bắc nước ta có mùa đông rét. Vậy Việt Nam ở đới nào?', en: 'Northern Viet Nam has a chilly winter. So which zone is Viet Nam in?' },
            options: [
              { text: { vi: 'Đới lạnh, vì có mùa đông rét.', en: 'The cold zone, because winter is chilly.' }, feedback: { vi: 'Đới lạnh ở quanh hai cực, băng tuyết gần như quanh năm. Việt Nam chỉ rét vài tháng, còn lại ấm nóng.', en: 'The cold zones are around the poles, with ice and snow almost all year. Viet Nam is chilly for only a few months and warm the rest of the year.' } },
              { text: { vi: 'Đới nóng, vì gần xích đạo.', en: 'The hot zone, as it is near the equator.' }, correct: true, feedback: { vi: 'Đúng. Trên quả địa cầu, Việt Nam nằm trong dải đới nóng, phía trên xích đạo.', en: 'Yes. On the globe Viet Nam lies in the hot band, just above the equator.' } },
              { text: { vi: 'Đới ôn hoà, vì có ngày rét.', en: 'The temperate zone, as it has cold days.' }, feedback: { vi: 'Vài ngày rét chưa đổi được khí hậu. Khí hậu là thời tiết thường gặp trong nhiều năm, và Việt Nam nóng ấm phần lớn thời gian.', en: 'A few cold days do not change the climate. Climate is the usual weather over many years, and Viet Nam is warm most of the time.' } }
            ],
            explain: { vi: 'Khí hậu là thời tiết thường gặp trong nhiều năm. Việt Nam nóng ấm phần lớn năm nên thuộc đới nóng.', en: 'Climate is the usual weather over many years. Viet Nam is warm for most of the year: the hot zone.' } } },
          { type: 'callout', kind: 'model', text: { vi: 'Hình chỉ là mô hình, không đúng tỉ lệ. Ranh giới các đới là đường tưởng tượng. Trong mỗi đới, núi cao vẫn lạnh hơn đồng bằng.', en: 'The pictures are a model, not to scale. The borders between zones are imaginary lines. Inside each zone, high mountains are still colder than the lowlands.' } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        links: [{ lesson: 's3-day-night', note: { vi: 'Ôn lại cách Trái Đất tự quay tạo ngày và đêm.', en: 'Review how Earth spinning creates day and night.' } }],
        figure: { svg: figMap,
          alt: { vi: 'Sơ đồ: quả địa cầu tô năm đới khí hậu, Việt Nam tô đỏ trong đới nóng. Bốn ô: đới nóng có cây dừa và voi; đới ôn hoà có bốn mùa với cây phong, cây táo; đới lạnh có băng tuyết và gấu trắng; gần cực nắng chiếu xiên.', en: 'Map: a globe in five climate zones, Viet Nam in red in the hot zone. Four boxes: the hot zone with a coconut palm and an elephant; the temperate zone with four seasons, a maple and an apple tree; the cold zone with ice, snow and a polar bear; near the poles sunlight is slanted.' },
          caption: { vi: 'Cả bài trong một hình.', en: 'The whole lesson in one picture.' } },
        keyPoints: [
          { svg: picHalves, alt: { vi: 'Xích đạo chia Trái Đất thành bán cầu Bắc và bán cầu Nam.', en: 'The equator splits the Earth into the Northern and Southern Hemispheres.' },
            text: { vi: 'Xích đạo chia hai bán cầu Bắc, Nam.', en: 'The equator makes two hemispheres.' } },
          { svg: picZones, alt: { vi: 'Năm đới khí hậu trên quả địa cầu.', en: 'The five climate zones on a globe.' },
            text: { vi: 'Năm đới, giống nhau qua xích đạo.', en: 'Five zones, matching across the equator.' } },
          { svg: picBeams, alt: { vi: 'Nắng chiếu thẳng ở xích đạo, chiếu xiên gần cực.', en: 'Sunlight is straight at the equator and slanted near the poles.' },
            text: { vi: 'Gần cực, nắng chiếu xiên nên lạnh.', en: 'Near the poles, slanted sun: cold.' } },
          { svg: picVN, alt: { vi: 'Việt Nam nằm trong đới nóng.', en: 'Viet Nam is in the hot zone.' },
            text: { vi: 'Việt Nam nằm trong đới nóng.', en: 'Viet Nam is in the hot zone.' } },
          { svg: picPoles, alt: { vi: 'Gấu trắng ở trên cực Bắc, chim cánh cụt ở dưới cực Nam của quả địa cầu.', en: 'A polar bear on top at the North Pole, a penguin at the bottom by the South Pole.' },
            text: { vi: 'Gấu trắng ở bắc, cánh cụt ở nam.', en: 'Polar bears north, penguins south.' } }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: { vi: 'Đi từ cực Bắc xuống cực Nam, con gặp các đới theo thứ tự nào?', en: 'Going from the North Pole to the South Pole, in what order do you meet the zones?' },
            items: [
              { text: { vi: 'Đới lạnh phía bắc', en: 'Northern cold zone' } },
              { text: { vi: 'Đới ôn hoà phía bắc', en: 'Northern temperate zone' } },
              { text: { vi: 'Đới nóng', en: 'Hot zone' } },
              { text: { vi: 'Đới ôn hoà phía nam', en: 'Southern temperate zone' } },
              { text: { vi: 'Đới lạnh phía nam', en: 'Southern cold zone' } }
            ],
            wrongFeedback: { vi: 'Con nhìn lại quả địa cầu xem, đới nóng ở giữa. Đi ra mỗi phía là đới ôn hoà, rồi đến đới lạnh ở hai cực.', en: 'Look at the globe again: the hot zone is in the middle. Going out each way you meet a temperate zone, then a cold zone at the pole.' },
            explain: { vi: 'Lạnh, ôn hoà, nóng, ôn hoà, lạnh — hai nửa giống nhau như soi gương.', en: 'Cold, temperate, hot, temperate, cold: the two halves match like a mirror.' } },

          { id: 'p-count', type: 'numeric', kind: 'explain',
            prompt: { vi: 'Đếm cả đới ở hai bán cầu, Trái Đất có tất cả bao nhiêu đới khí hậu?', en: 'Counting the zones in both hemispheres, how many climate zones does the Earth have in all?' },
            answer: 5, unit: { vi: 'đới', en: 'zones' },
            commonErrors: [
              { value: 3, feedback: { vi: 'Con mới đếm 3 loại là nóng, ôn hoà, lạnh. Nhưng đới ôn hoà có 2 đới, đới lạnh cũng có 2 đới.', en: 'You counted 3 kinds: hot, temperate, cold. But there are 2 temperate zones and 2 cold zones.' } },
              { value: 4, feedback: { vi: 'Con quên đới nóng ở giữa rồi. 2 đới lạnh, 2 đới ôn hoà và 1 đới nóng.', en: 'You forgot the hot zone in the middle: 2 cold, 2 temperate and 1 hot.' } }
            ],
            wrongFeedback: { vi: 'Đếm từng dải màu trên quả địa cầu, từ trên xuống dưới.', en: 'Count each coloured band on the globe, from top to bottom.' },
            explain: { vi: '1 đới nóng + 2 đới ôn hoà + 2 đới lạnh = 5 đới.', en: '1 hot + 2 temperate + 2 cold = 5 zones.' } },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Bi nói: "Hai cực lạnh vì ở xa Mặt Trời." Bi sai ở đâu?', en: 'Bi says: "The poles are cold because they are far from the Sun." What is wrong?' },
            options: [
              { text: { vi: 'Hai cực lạnh vì nắng chiếu xiên.', en: 'The poles are cold because sunlight is slanted.' }, correct: true, feedback: { vi: 'Đúng. Khoảng cách tới Mặt Trời gần như bằng nhau. Nắng chiếu xiên trải rộng ra nên yếu.', en: 'Yes. The distance to the Sun is almost the same. Slanted sunlight spreads out, so it is weak.' } },
              { text: { vi: 'Bi đúng, cực ở xa Mặt Trời nhất.', en: 'Bi is right, the poles are furthest away.' }, feedback: { vi: 'Mặt Trời ở rất xa, nên cực và xích đạo cách Mặt Trời gần như bằng nhau. Khoảng cách không làm cực lạnh.', en: 'The Sun is so far away that the poles and the equator are almost the same distance from it. Distance does not make the poles cold.' } },
              { text: { vi: 'Hai cực lạnh vì không có nắng.', en: 'The poles are cold because there is no sun.' }, feedback: { vi: 'Hai cực vẫn có nắng, có tháng nắng cả ngày lẫn đêm. Nhưng nắng chiếu xiên nên yếu.', en: 'The poles do get sunshine; some months it shines day and night. But it comes in slanted, so it is weak.' } }
            ],
            explain: { vi: 'Gần cực lạnh vì nắng chiếu xiên, không phải vì xa Mặt Trời.', en: 'Near the poles it is cold because sunlight is slanted, not because the Sun is further away.' } },

          { id: 'p-pair', type: 'mcq', kind: 'find-error',
            figure: photoCard('pair', 'Bức vẽ của Nam: gấu trắng đứng cạnh chim cánh cụt trên cùng một nền tuyết.', 'Nam\'s drawing: a polar bear next to a penguin on the same snow.'),
            prompt: { vi: 'Nam vẽ gấu trắng và chim cánh cụt chơi chung trên một tảng băng. Nam sai ở đâu?', en: 'Nam draws a polar bear and a penguin playing on the same ice. What is wrong?' },
            options: [
              { text: { vi: 'Chúng sống ở hai cực khác nhau.', en: 'They live at different poles.' }, correct: true, feedback: { vi: 'Đúng. Gấu trắng ở quanh Bắc Cực, chim cánh cụt ở phía nam. Ngoài tự nhiên chúng không gặp nhau.', en: 'Yes. Polar bears live around the North Pole, penguins in the south. In the wild they never meet.' } },
              { text: { vi: 'Gấu trắng sống ở đới nóng.', en: 'Polar bears live in the hot zone.' }, feedback: { vi: 'Gấu trắng cần băng tuyết nên sống ở đới lạnh phía bắc. Nam sai khi vẽ hai con ở cùng một chỗ.', en: 'Polar bears need ice and snow, so they live in the northern cold zone. Nam\'s mistake is putting the two animals in one place.' } },
              { text: { vi: 'Không sai, băng nào cũng như nhau.', en: 'Nothing, all ice is the same.' }, feedback: { vi: 'Băng có ở cả hai cực, nhưng hai cực ở hai đầu Trái Đất. Gấu trắng ở đầu bắc, chim cánh cụt ở đầu nam.', en: 'There is ice at both poles, but the poles are at opposite ends of the Earth. Polar bears are at the north end, penguins at the south end.' } }
            ],
            explain: { vi: 'Hai đới lạnh ở hai đầu Trái Đất. Mỗi nơi có con vật riêng.', en: 'The two cold zones are at opposite ends of the Earth. Each has its own animals.' } },

          { id: 'p-plane', type: 'mcq', kind: 'what-if',
            figure: photoCard('plane', 'Một chiếc máy bay chở khách đang bay.', 'A passenger plane flying.'),
            prompt: { vi: 'Một máy bay bay từ xích đạo thẳng lên cực Bắc. Mặt đất bên dưới sẽ thế nào?', en: 'A plane flies from the equator straight to the North Pole. What happens to the land below?' },
            options: [
              { text: { vi: 'Lạnh dần, rồi đầy băng tuyết.', en: 'It gets colder, then icy.' }, correct: true, feedback: { vi: 'Đúng. Máy bay đi qua đới nóng, đới ôn hoà, rồi tới đới lạnh.', en: 'Yes. The plane crosses the hot zone, the temperate zone and then the cold zone.' } },
              { text: { vi: 'Nóng dần, vì lên phía trên.', en: 'It gets hotter, going up.' }, feedback: { vi: 'Phía bắc vẽ ở trên chỉ là cách vẽ bản đồ, không gần Mặt Trời hơn. Đi về cực thì lạnh dần.', en: 'North is drawn at the top only by habit; it is not nearer the Sun. Going towards a pole it gets colder.' } },
              { text: { vi: 'Nóng như nhau suốt đường bay.', en: 'Just as hot all the way.' }, feedback: { vi: 'Gần cực nắng chiếu xiên hơn, nên mặt đất lạnh dần. Không thể nóng như nhau.', en: 'Near the pole the sunlight is more slanted, so the land gets colder. It cannot stay the same.' } }
            ],
            explain: { vi: 'Càng xa xích đạo, càng gần cực thì càng lạnh.', en: 'The further from the equator and the closer to a pole, the colder it is.' } },

          { id: 'p-south', type: 'mcq', kind: 'predict',
            prompt: { vi: 'Ở bán cầu Nam, đi từ xích đạo xuống cực Nam, con lần lượt gặp những đới nào?', en: 'In the Southern Hemisphere, going from the equator to the South Pole, which zones do you meet in turn?' },
            options: [
              { text: { vi: 'Nóng, rồi lạnh, rồi ôn hoà.', en: 'Hot, then cold, then temperate.' }, feedback: { vi: 'Đới lạnh ở sát cực nên sẽ gặp sau cùng. Đới ôn hoà nằm giữa đới nóng và đới lạnh.', en: 'The cold zone is right at the pole, so you meet it last. The temperate zone sits between the hot and the cold zones.' } },
              { text: { vi: 'Nóng, rồi ôn hoà, rồi lạnh.', en: 'Hot, then temperate, then cold.' }, correct: true, feedback: { vi: 'Đúng. Giống hệt bán cầu Bắc, như soi gương qua xích đạo.', en: 'Yes. Just like the Northern Hemisphere, a mirror image across the equator.' } },
              { text: { vi: 'Lạnh, rồi ôn hoà, rồi nóng.', en: 'Cold, then temperate, then hot.' }, feedback: { vi: 'Con đi ngược rồi. Xuất phát ở xích đạo là đang ở đới nóng, nên phải gặp đới nóng trước.', en: 'That is backwards. Starting at the equator you are in the hot zone, so you meet it first.' } }
            ],
            explain: { vi: 'Hai bán cầu giống nhau, đi từ xích đạo ra cực đều gặp nóng, ôn hoà, lạnh.', en: 'Both hemispheres match: from the equator to a pole it is hot, temperate, cold.' } },

          { id: 'p-sort', type: 'classify', kind: 'explain',
            prompt: { vi: 'Con vật hay cây này quen thuộc ở đới nào?', en: 'Which zone is each animal or plant usually found in?' },
            buckets: [
              { id: 'hot', label: { vi: 'Đới nóng', en: 'Hot zone' } },
              { id: 'temperate', label: { vi: 'Đới ôn hoà', en: 'Temperate zone' } },
              { id: 'cold', label: { vi: 'Đới lạnh', en: 'Cold zone' } }
            ],
            items: [
              { text: { vi: 'Gấu trắng', en: 'Polar bear' }, bucket: 'cold', feedback: { vi: 'Gấu trắng có lông dày, sống trên băng quanh Bắc Cực.', en: 'Polar bears have thick fur and live on the ice around the North Pole.' } },
              { text: { vi: 'Chim cánh cụt hoàng đế', en: 'Emperor penguin' }, bucket: 'cold', feedback: { vi: 'Chim cánh cụt hoàng đế sống trên băng ở Nam Cực.', en: 'Emperor penguins live on the ice of Antarctica.' } },
              { text: { vi: 'Cây dừa', en: 'Coconut palm' }, bucket: 'hot', feedback: { vi: 'Cây dừa cần nắng nóng quanh năm, như ở bờ biển nước ta.', en: 'Coconut palms need heat all year, like on our country\'s coasts.' } },
              { text: { vi: 'Con voi', en: 'Elephant' }, bucket: 'hot', feedback: { vi: 'Voi sống ở những nơi nóng, như Tây Nguyên, châu Phi.', en: 'Elephants live in hot places, like the Central Highlands or Africa.' } },
              { text: { vi: 'Gấu trúc', en: 'Giant panda' }, bucket: 'temperate', feedback: { vi: 'Gấu trúc sống ở rừng tre trên núi Trung Quốc, nơi có bốn mùa.', en: 'Giant pandas live in bamboo forests in the mountains of China, where there are four seasons.' } },
              { text: { vi: 'Cây phong lá đỏ', en: 'Red maple' }, bucket: 'temperate', feedback: { vi: 'Lá phong đỏ rực vào mùa thu, mùa đông thì rụng. Đó là dấu hiệu của bốn mùa.', en: 'Maple leaves turn red in autumn and fall in winter: a sign of four seasons.' } }
            ],
            explain: { vi: 'Mỗi đới có con vật, cây cối hợp với độ nóng lạnh ở đó.', en: 'Each zone has animals and plants that suit how hot or cold it is.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Nắng chiếu thẳng hay chiếu xiên có ngay quanh con, mỗi ngày.', en: 'Straight and slanted sunlight are all around you, every day.' },
        figure: { svg: picSlant, alt: { vi: 'Bên trái: 3 tia nắng chiếu thẳng xuống, vệt sáng ngắn. Bên phải: 3 tia nắng chiếu xiên, vệt sáng dài.', en: 'Left: 3 sunbeams shine straight down, a short sunny patch. Right: 3 slanted sunbeams, a long patch.' } },
        questions: [
          { id: 'a-noon', type: 'mcq', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 333\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"75\" rx=\"12\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#2563eb\" font-weight=\"700\" y=\"48\" font-size=\"22\">Nắng chiếu thẳng</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#2563eb\" font-weight=\"700\" y=\"71\" font-size=\"18\">Straight sun</text></g><path d=\"M200,95 L200,123 M193,114 L200,123 L207,114\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"129\" width=\"372\" height=\"75\" rx=\"12\" fill=\"#f0fdfa\" stroke=\"#0f766e\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#0f766e\" font-weight=\"700\" y=\"163\" font-size=\"22\">Gom chỗ nhỏ</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#0f766e\" font-weight=\"700\" y=\"186\" font-size=\"18\">Small bright spot</text></g><path d=\"M200,210 L200,238 M193,229 L200,238 L207,229\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"244\" width=\"372\" height=\"75\" rx=\"12\" fill=\"#fffbeb\" stroke=\"#d97706\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#d97706\" font-weight=\"700\" y=\"278\" font-size=\"22\">Trưa nóng gắt</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#d97706\" font-weight=\"700\" y=\"301\" font-size=\"18\">Strong at noon</text></g></svg>", alt: { vi: 'Sơ đồ góc chiếu Mặt Trời buổi trưa và buổi chiều.', en: 'Diagram comparing straight noon sunlight and slanted afternoon sunlight.' } },
            prompt: { vi: 'Buổi trưa Mặt Trời ở cao, chiều tối Mặt Trời ở thấp. Lúc nào nắng gắt hơn?', en: 'At noon the Sun is high; late in the day it is low. When is the sunshine stronger?' },
            options: [
              { text: { vi: 'Buổi trưa, vì nắng chiếu gần thẳng.', en: 'At noon, as it shines nearly straight.' }, correct: true, feedback: { vi: 'Đúng. Nắng gần thẳng dồn vào chỗ nhỏ nên gắt. Vì thế buổi trưa con nên đội mũ.', en: 'Yes. Nearly straight sunlight is crowded into a small spot, so it is strong. That is why you wear a hat at noon.' } },
              { text: { vi: 'Chiều tối, vì Mặt Trời to hơn.', en: 'Late in the day, as the Sun looks bigger.' }, feedback: { vi: 'Mặt Trời trông to là do mắt ta. Lúc ấy nắng chiếu xiên, trải rộng nên dịu hơn.', en: 'The Sun only looks bigger to our eyes. Then the light is slanted and spread out, so it is gentler.' } },
              { text: { vi: 'Như nhau, vì cùng một Mặt Trời.', en: 'The same, as it is the same Sun.' }, feedback: { vi: 'Cùng một Mặt Trời, nhưng nắng chiếu thẳng hay xiên thì khác nhau. Xiên thì yếu hơn.', en: 'It is the same Sun, but straight and slanted sunlight are different. Slanted is weaker.' } }
            ],
            explain: { vi: 'Nắng chiếu càng thẳng càng gắt, càng xiên càng dịu.', en: 'The straighter the sunlight, the stronger; the more slanted, the gentler.' } },

          { id: 'a-globe', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Trên quả địa cầu, Việt Nam gần xích đạo hay gần cực Bắc hơn?', en: 'On a globe, is Viet Nam closer to the equator or to the North Pole?' },
            options: [
              { text: { vi: 'Gần cực Bắc hơn.', en: 'Closer to the North Pole.' }, feedback: { vi: 'Việt Nam ở bán cầu Bắc, nhưng cực Bắc còn rất xa, qua cả đới ôn hoà. Việt Nam ở ngay phía trên xích đạo.', en: 'Viet Nam is in the Northern Hemisphere, but the North Pole is far away, past the whole temperate zone. Viet Nam is just above the equator.' } },
              { text: { vi: 'Gần xích đạo hơn.', en: 'Closer to the equator.' }, correct: true, feedback: { vi: 'Đúng. Việt Nam nằm trong đới nóng, không xa xích đạo. Vì vậy nước ta nóng nhiều tháng.', en: 'Yes. Viet Nam is in the hot zone, not far from the equator. That is why it is warm for most months.' } },
              { text: { vi: 'Gần cực Nam hơn.', en: 'Closer to the South Pole.' }, feedback: { vi: 'Cực Nam ở bán cầu Nam, bên kia xích đạo. Việt Nam ở bán cầu Bắc.', en: 'The South Pole is in the Southern Hemisphere, across the equator. Viet Nam is in the Northern Hemisphere.' } }
            ],
            explain: { vi: 'Việt Nam ở bán cầu Bắc, trong đới nóng, gần xích đạo hơn cực Bắc.', en: 'Viet Nam is in the Northern Hemisphere, in the hot zone, closer to the equator than to the North Pole.' } },

          { id: 'a-pack', type: 'mcq', kind: 'real-world',
            figure: photoCard('pack', 'Một chiếc va-li mở, còn trống, đặt trên nền tuyết. Phía sau là đồi băng.', 'An open, empty suitcase on snow, with icy hills behind.'),
            prompt: { vi: 'Nhà con đi thăm một nơi ở đới lạnh. Nên mang theo gì?', en: 'Your family visits a place in a cold zone. What should you pack?' },
            options: [
              { text: { vi: 'Đồ bơi và mũ rộng vành.', en: 'Swimsuits and sun hats.' }, feedback: { vi: 'Đồ bơi hợp với biển đới nóng. Ở đới lạnh có băng tuyết, con sẽ bị lạnh cóng.', en: 'Swimsuits suit a beach in the hot zone. In a cold zone there is ice and snow: you would freeze.' } },
              { text: { vi: 'Áo cộc và quần đùi mỏng.', en: 'T-shirts and thin shorts.' }, feedback: { vi: 'Áo cộc chỉ hợp với nơi nóng. Đới lạnh rất lạnh gần như quanh năm.', en: 'T-shirts only suit hot places. A cold zone is very cold almost all year.' } },
              { text: { vi: 'Áo khoác dày, mũ, găng tay.', en: 'Thick coats, hats and gloves.' }, correct: true, feedback: { vi: 'Đúng. Đới lạnh có băng tuyết gần như quanh năm, cần đồ thật ấm.', en: 'Yes. A cold zone has ice and snow almost all year, so you need very warm clothes.' } }
            ],
            explain: { vi: 'Biết một nơi ở đới nào, con đoán được thời tiết thường gặp ở đó.', en: 'Knowing which zone a place is in tells you what weather to expect there.' } },

          /* Added 11/12/2026 (Tự soạn theo SGK Tự nhiên và Xã hội 3 (Kết nối tri thức), Bài 27) */
          { id: 's3-cz-apply-temperate', type: 'mcq', kind: 'real-world',
            figure: { svg: picSeasons, alt: { vi: 'Bốn ô nhỏ minh hoạ hàng cây qua bốn mùa xuân, hè nắng ấm, thu lá đỏ và đông có tuyết, bên dưới có dấu hỏi về đới khí hậu.', en: 'Four panels showing trees through spring, warm summer, red autumn leaves, and snowy winter, with a question mark asking which climate zone.' } },
            prompt: { vi: 'Nơi bạn con ở có bốn mùa rõ rệt: hè ấm, thu lá đỏ, đông có tuyết. Nơi đó ở đới nào?', en: 'Where your friend lives has four clear seasons: warm summer, red autumn leaves, snowy winter. Which zone is it?' },
            options: [
              { text: { vi: 'Đới ôn hoà', en: 'Temperate zone' }, correct: true, feedback: { vi: 'Đúng rồi. Đới ôn hoà không quá nóng, không quá lạnh và có bốn mùa xuân, hạ, thu, đông rõ rệt.', en: 'Right. The temperate zone is mild and has four clear seasons: spring, summer, autumn, and winter.' } },
              { text: { vi: 'Đới nóng', en: 'Hot zone' }, feedback: { vi: 'Đới nóng ở quanh xích đạo, nóng quanh năm, không có mùa đông tuyết rơi.', en: 'The hot zone is around the equator. It is hot all year, with no snowy winter.' } },
              { text: { vi: 'Đới lạnh ở cực', en: 'Cold polar zone' }, feedback: { vi: 'Đới lạnh quanh hai cực có băng tuyết gần như quanh năm, không có mùa hè ấm.', en: 'The cold zones around the poles have ice and snow almost all year, with no warm summer.' } }
            ],
            explain: { vi: 'Nơi có bốn mùa rõ rệt (hè ấm, thu lá đỏ, đông có tuyết) và không quá nóng hay quá lạnh thuộc đới ôn hoà.', en: 'A place with four clear seasons (warm summer, red autumn leaves, snowy winter) belongs to the temperate zone.' } }
        ],
        mission: { vi: '**Làm cùng bố mẹ.** Tìm một quả địa cầu, hoặc bản đồ thế giới. Chỉ ra xích đạo, cực Bắc, cực Nam và Việt Nam. Rồi trong phòng tối, chiếu đèn pin thẳng xuống tờ giấy, sau đó chiếu nghiêng. Vệt sáng nào to hơn, mờ hơn? Đừng chiếu đèn vào mắt ai.', en: '**Do it with a grown-up:** Find a globe or a world map. Point to the equator, the North Pole, the South Pole and Viet Nam. Then, in a dark room, shine a torch straight down on a sheet of paper, then at a slant. Which patch of light is bigger and dimmer? Never shine the torch into anyone\'s eyes.' }
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'globe', front: { vi: 'Quả địa cầu là gì?', en: 'What is a globe?' },
            back: { vi: 'Là mô hình thu nhỏ của Trái Đất. Trái Đất có dạng hình cầu giống quả địa cầu.', en: 'A small model of the Earth. The Earth is shaped like a ball, just like it.' },
            figure: { svg: picGlobeModel, alt: { vi: 'Trái Đất và quả địa cầu thu nhỏ.', en: 'The Earth and a small globe.' } } },
          { id: 'equator', front: { vi: 'Xích đạo ở đâu? Đường xích đạo chia Trái Đất thế nào?', en: 'Where is the equator? How does it split the Earth?' },
            back: { vi: 'Ở giữa, cách đều hai cực. Đường xích đạo chia Trái Đất thành bán cầu Bắc và bán cầu Nam.', en: 'Around the middle, halfway between the poles. It splits the Earth into the Northern and Southern Hemispheres.' } },
          { id: 'five', front: { vi: 'Kể tên 5 đới khí hậu từ bắc xuống nam.', en: 'Name the 5 climate zones from north to south.' },
            back: { vi: 'Đới lạnh, đới ôn hoà, đới nóng, đới ôn hoà, đới lạnh.', en: 'Cold, temperate, hot, temperate, cold.' },
            figure: { svg: picZones, alt: { vi: 'Năm đới khí hậu trên quả địa cầu.', en: 'The five climate zones on a globe.' } } },
          { id: 'slant', front: { vi: 'Vì sao gần hai cực lại lạnh?', en: 'Why is it cold near the poles?' },
            back: { vi: 'Vì nắng chiếu xiên. Cùng một chùm nắng trải ra chỗ rộng hơn, nên mỗi chỗ ít ấm hơn.', en: 'Because sunlight comes in slanted. The same beam spreads over more ground, so each spot gets less warmth.' } },
          { id: 'not-far', front: { vi: 'Có bạn nói: "Hai cực lạnh vì xa Mặt Trời." Đúng hay sai?', en: '"The poles are cold because they are far from the Sun." True or false?' },
            back: { vi: 'Sai. Mặt Trời rất xa, cực và xích đạo cách Mặt Trời gần như bằng nhau.', en: 'False. The Sun is so far away that the poles and the equator are almost the same distance from it.' } },
          { id: 'vn', front: { vi: 'Việt Nam ở bán cầu nào, đới nào?', en: 'Which hemisphere and which zone is Viet Nam in?' },
            back: { vi: 'Bán cầu Bắc, đới nóng. Miền Bắc rét vài tháng nhưng phần lớn năm vẫn ấm nóng.', en: 'The Northern Hemisphere, the hot zone. The north is chilly for a few months, but warm most of the year.' } },
          { id: 'animals', front: { vi: 'Gấu trắng và chim cánh cụt có sống cùng nhau không?', en: 'Do polar bears and penguins live together?' },
            back: { vi: 'Không. Gấu trắng ở quanh Bắc Cực, chim cánh cụt ở phía nam, nhiều nhất quanh Nam Cực.', en: 'No. Polar bears live around the North Pole; penguins live in the south, most of them around the South Pole.' },
            figure: { svg: picPoles, alt: { vi: 'Gấu trắng ở cực Bắc, chim cánh cụt ở cực Nam.', en: 'A polar bear at the North Pole, a penguin at the South Pole.' } } },
          { id: 'climate', front: { vi: 'Thời tiết và khí hậu khác nhau thế nào?', en: 'How are weather and climate different?' },
            back: { vi: 'Thời tiết là trời hôm nay. Khí hậu là thời tiết thường gặp ở một nơi trong nhiều năm.', en: 'Weather is what the sky is like today. Climate is the usual weather of a place over many years.' } },
          { id: 'day-night', front: { vi: 'Bài "Ngày và đêm" cũng có Mặt Trời và Trái Đất. Bài ấy nói gì?', en: 'The "Day and night" lesson also has the Sun and the Earth. What did it show?' },
            back: { vi: 'Trái Đất tự quay nên có ngày và đêm. Còn nắng thẳng hay xiên làm ra các đới nóng, lạnh.', en: 'The Earth spins, which gives day and night. Straight or slanted sunlight makes the hot and cold zones.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("s3-climate-zones", {
 "figures": {
  "p-count": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><defs><clipPath id=\"globeClip2\"><circle cx=\"200\" cy=\"88\" r=\"68\"/></clipPath></defs><g clip-path=\"url(#globeClip2)\"><rect x=\"128\" y=\"20\" width=\"144\" height=\"24\" fill=\"#bae6fd\"/><rect x=\"128\" y=\"44\" width=\"144\" height=\"26\" fill=\"#bbf7d0\"/><rect x=\"128\" y=\"70\" width=\"144\" height=\"36\" fill=\"#fed7aa\"/><rect x=\"128\" y=\"106\" width=\"144\" height=\"26\" fill=\"#bbf7d0\"/><rect x=\"128\" y=\"132\" width=\"144\" height=\"24\" fill=\"#bae6fd\"/></g><circle cx=\"200\" cy=\"88\" r=\"68\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2.5\"/><line x1=\"132\" y1=\"88\" x2=\"268\" y2=\"88\" stroke=\"#dc2626\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><circle cx=\"332\" cy=\"54\" r=\"22\" fill=\"#ea580c\"/><text x=\"332\" y=\"63\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ffffff\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"186\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Có mấy đới khí hậu?</text><text class=\"en\" x=\"200\" y=\"206\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1e293b\">How many climate zones?</text></g></svg>",
   "alt": {
    "vi": "Quả địa cầu chia các dải màu khí hậu từ cực Bắc xuống cực Nam kèm dấu hỏi số đới.",
    "en": "A globe divided into climate colour bands from North to South Pole with a question mark for number of zones."
   }
  },
  "p-error": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"46\" cy=\"28\" r=\"14\" fill=\"#fde68a\" stroke=\"#475569\" stroke-width=\"1.8\"/><circle cx=\"42\" cy=\"26\" r=\"1.8\" fill=\"#1e293b\"/><circle cx=\"50\" cy=\"26\" r=\"1.8\" fill=\"#1e293b\"/><path d=\"M42,34 Q46,31 50,34\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.6\"/><path d=\"M32,54 Q46,42 60,54 Z\" fill=\"#60a5fa\" stroke=\"#475569\" stroke-width=\"1.6\"/><rect x=\"76\" y=\"10\" width=\"224\" height=\"58\" rx=\"10\" fill=\"#ffffff\" stroke=\"#ea580c\" stroke-width=\"2\"/><polygon points=\"76,26 64,30 76,34\" fill=\"#ffffff\" stroke=\"#ea580c\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"188\" y=\"33\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">Cực xa Mặt Trời?</text><text class=\"en\" x=\"188\" y=\"55\" text-anchor=\"middle\" font-size=\"17\" fill=\"#ea580c\">Far from the Sun?</text></g><circle cx=\"48\" cy=\"124\" r=\"24\" fill=\"#fde047\" stroke=\"#eab308\" stroke-width=\"2.5\"/><line x1=\"76\" y1=\"92\" x2=\"206\" y2=\"92\" stroke=\"#eab308\" stroke-width=\"2.5\"/><polygon points=\"212,92 204,96 204,88\" fill=\"#eab308\"/><line x1=\"76\" y1=\"124\" x2=\"188\" y2=\"124\" stroke=\"#eab308\" stroke-width=\"3\"/><polygon points=\"194,124 186,128 186,120\" fill=\"#eab308\"/><line x1=\"76\" y1=\"156\" x2=\"206\" y2=\"156\" stroke=\"#eab308\" stroke-width=\"2.5\"/><polygon points=\"212,156 204,160 204,152\" fill=\"#eab308\"/><circle cx=\"264\" cy=\"124\" r=\"54\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2.5\"/><line x1=\"210\" y1=\"124\" x2=\"318\" y2=\"124\" stroke=\"#dc2626\" stroke-width=\"2.2\" stroke-dasharray=\"6 4\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"264\" y=\"198\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">Xích đạo</text><text class=\"en\" x=\"264\" y=\"214\" text-anchor=\"middle\" font-size=\"14\" fill=\"#dc2626\">Equator</text></g></svg>",
   "alt": {
    "vi": "Mặt Trời chiếu tia song song tới Trái Đất.",
    "en": "Sun sending parallel rays to Earth with Bi asking if poles are farther from the Sun."
   }
  },
  "p-south": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><defs><clipPath id=\"southHalf\"><rect x=\"100\" y=\"54\" width=\"200\" height=\"110\"/></clipPath><clipPath id=\"southGlobe\"><circle cx=\"200\" cy=\"54\" r=\"98\"/></clipPath></defs><g clip-path=\"url(#southHalf)\"><circle cx=\"200\" cy=\"54\" r=\"98\" fill=\"#e0f2fe\" stroke=\"#334155\" stroke-width=\"2.5\"/><line x1=\"102\" y1=\"88\" x2=\"298\" y2=\"88\" stroke=\"#475569\" stroke-width=\"2\" clip-path=\"url(#southGlobe)\"/><line x1=\"102\" y1=\"122\" x2=\"298\" y2=\"122\" stroke=\"#475569\" stroke-width=\"2\" clip-path=\"url(#southGlobe)\"/></g><line x1=\"94\" y1=\"54\" x2=\"306\" y2=\"54\" stroke=\"#dc2626\" stroke-width=\"3\" stroke-dasharray=\"6 4\"/><line x1=\"200\" y1=\"60\" x2=\"200\" y2=\"142\" stroke=\"#ea580c\" stroke-width=\"3\"/><polygon points=\"200,150 194,139 206,139\" fill=\"#ea580c\"/><text x=\"172\" y=\"80\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">1</text><text x=\"172\" y=\"114\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">2</text><text x=\"172\" y=\"144\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">3</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"24\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">Xích đạo</text><text class=\"en\" x=\"200\" y=\"45\" text-anchor=\"middle\" font-size=\"17\" fill=\"#dc2626\">Equator</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"188\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Bán cầu Nam: 1 → 2 → 3?</text><text class=\"en\" x=\"200\" y=\"208\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1e293b\">Southern hemisphere: 1 to 2 to 3?</text></g></svg>",
   "alt": {
    "vi": "Nửa dưới quả địa cầu có mũi tên đi từ Xích đạo xuống Cực Nam qua ba vùng trống.",
    "en": "Southern hemisphere of the globe with arrow from Equator to South Pole labelled 1 to 2 to 3 ?."
   }
  }
 },
 "prompts": {
  "p-error": "Bi nói hai cực lạnh vì ở xa Mặt Trời. Bi sai ở đâu?"
 },
 "optionPics": {
  "a-pack": [
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><ellipse cx=\"100\" cy=\"40\" rx=\"44\" ry=\"11\" fill=\"#facc15\" stroke=\"#475569\" stroke-width=\"2\"/><path d=\"M74,40 Q100,12 126,40 Z\" fill=\"#fde047\" stroke=\"#475569\" stroke-width=\"2\"/><line x1=\"78\" y1=\"58\" x2=\"78\" y2=\"74\" stroke=\"#0284c7\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"122\" y1=\"58\" x2=\"122\" y2=\"74\" stroke=\"#0284c7\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M72,72 L128,72 L120,122 L100,108 L80,122 Z\" fill=\"#38bdf8\" stroke=\"#0369a1\" stroke-width=\"2.2\"/></svg>",
    "alt": {
     "vi": "Bộ đồ bơi và chiếc mũ rộng vành đi biển.",
     "en": "A swimsuit and wide-brimmed beach hat."
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"72,22 128,22 146,44 130,56 124,44 124,80 76,80 76,44 70,56 54,44\" fill=\"#fb923c\" stroke=\"#1e293b\" stroke-width=\"2\"/><polygon points=\"78,86 122,86 126,124 106,124 100,106 94,124 74,124\" fill=\"#60a5fa\" stroke=\"#1e293b\" stroke-width=\"2\"/></svg>",
    "alt": {
     "vi": "Áo cộc tay và quần đùi mỏng mùa hè.",
     "en": "A short-sleeve t-shirt and summer shorts."
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M78,34 Q100,12 122,34 Z\" fill=\"#dc2626\" stroke=\"#1e293b\" stroke-width=\"2\"/><rect x=\"74\" y=\"32\" width=\"52\" height=\"8\" rx=\"3\" fill=\"#b91c1c\" stroke=\"#1e293b\" stroke-width=\"1.6\"/><circle cx=\"100\" cy=\"14\" r=\"5.5\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><polygon points=\"62,46 138,46 150,82 134,90 128,68 128,124 72,124 72,68 66,90 50,82\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"2.2\"/><line x1=\"100\" y1=\"46\" x2=\"100\" y2=\"124\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"72\" y1=\"70\" x2=\"128\" y2=\"70\" stroke=\"#1e3a8a\" stroke-width=\"1.5\"/><line x1=\"72\" y1=\"92\" x2=\"128\" y2=\"92\" stroke=\"#1e3a8a\" stroke-width=\"1.5\"/><line x1=\"72\" y1=\"110\" x2=\"128\" y2=\"110\" stroke=\"#1e3a8a\" stroke-width=\"1.5\"/><rect x=\"20\" y=\"96\" width=\"22\" height=\"26\" rx=\"9\" fill=\"#ef4444\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><ellipse cx=\"42\" cy=\"108\" rx=\"6\" ry=\"4\" fill=\"#ef4444\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"158\" y=\"96\" width=\"22\" height=\"26\" rx=\"9\" fill=\"#ef4444\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><ellipse cx=\"158\" cy=\"108\" rx=\"6\" ry=\"4\" fill=\"#ef4444\" stroke=\"#1e293b\" stroke-width=\"1.5\"/></svg>",
    "alt": {
     "vi": "Áo khoác phao dày, mũ len và đôi găng tay ấm.",
     "en": "A thick puffer coat, knit beanie, and warm mittens."
    }
   }
  ]
 },
 "cards": {
  "equator": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"116\" cy=\"110\" r=\"68\" fill=\"#60a5fa\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M78.6,86.2 Q109.2,65.8 133,93 Q122.8,116.8 95.6,113.4 Z\" fill=\"#4ade80\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/><path d=\"M126.2,120.2 Q153.4,113.4 146.6,144 Q122.8,154.2 119.4,133.8 Z\" fill=\"#4ade80\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/><line x1=\"40\" y1=\"110\" x2=\"192\" y2=\"110\" stroke=\"#94a3b8\" stroke-width=\"4\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"296\" y=\"46\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Bán cầu Bắc</text><text class=\"en\" x=\"296\" y=\"67\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">North Hemisphere</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"296\" y=\"108\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Xích đạo</text><text class=\"en\" x=\"296\" y=\"129\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Equator</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"296\" y=\"170\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Bán cầu Nam</text><text class=\"en\" x=\"296\" y=\"191\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">South Hemisphere</text></g></svg>",
   "alt": {
    "vi": "Quả địa cầu có đường kẻ đỏ ngang ghi Xích đạo.",
    "en": "A globe with a red horizontal line labelled Equator dividing Northern and Southern Hemispheres."
   }
  },
  "vn": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"112\" cy=\"102\" r=\"66\" fill=\"#60a5fa\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M75.69999999999999,78.9 Q105.4,59.1 128.5,85.5 Q118.6,108.6 92.2,105.3 Z\" fill=\"#4ade80\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/><path d=\"M121.9,111.9 Q148.3,105.3 141.7,135 Q118.6,144.9 115.3,125.1 Z\" fill=\"#4ade80\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/><rect x=\"46\" y=\"76\" width=\"132\" height=\"52\" fill=\"#fb923c\" opacity=\"0.45\"/><line x1=\"46\" y1=\"102\" x2=\"178\" y2=\"102\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><circle cx=\"136\" cy=\"86\" r=\"8\" fill=\"#dc2626\" stroke=\"#fff\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"288\" y=\"92\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Việt Nam</text><text class=\"en\" x=\"288\" y=\"113\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Vietnam</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"188\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Việt Nam ở đới nóng</text><text class=\"en\" x=\"200\" y=\"209\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Vietnam is in hot zone</text></g></svg>",
   "alt": {
    "vi": "Quả địa cầu đánh dấu nổi bật vị trí Việt Nam trong dải màu cam.",
    "en": "A globe highlighting Vietnam in the warm orange belt above the Equator, labelled Vietnam in hot zone."
   }
  }
 },
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "connect",
  "prompt": {
   "vi": "Vì sao ở xích đạo trời nóng quanh năm còn ở hai cực lại lạnh giá quanh năm?",
   "en": "Why is it hot all year at the equator while the two poles stay freezing cold all year?"
  },
  "points": [
   {
    "vi": "Ở xích đạo, nắng chiếu thẳng góc nên tập trung nhiều nhiệt.",
    "en": "At the equator, sunlight hits nearly straight on and concentrates heat."
   },
   {
    "vi": "Ở hai cực, ánh nắng chiếu rất xiên nên trải rộng và yếu đi.",
    "en": "At the poles, sunlight hits at a low slant and spreads thin."
   }
  ],
  "model": {
   "vi": "Ở xích đạo, nắng chiếu thẳng góc nên rất nóng. Ở hai cực, nắng chiếu xiên yếu nên băng tuyết lạnh quanh năm.",
   "en": "Sunlight hits straight on at the equator, making it hot. At the poles, sunlight slants thinly, keeping them icy cold."
  },
  "explain": {
   "vi": "Góc chiếu của tia sáng Mặt Trời lên mặt cong Trái Đất quyết định mỗi đới nóng hay lạnh.",
   "en": "The angle of sunlight hitting curved Earth decides how hot or cold each climate zone is."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><circle cx=\"44\" cy=\"110\" r=\"22\" fill=\"#facc15\" stroke=\"#d97706\" stroke-width=\"2\"/><line x1=\"70.0\" y1=\"110.0\" x2=\"77.0\" y2=\"110.0\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"62.4\" y1=\"128.4\" x2=\"67.3\" y2=\"133.3\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"44.0\" y1=\"136.0\" x2=\"44.0\" y2=\"143.0\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"25.6\" y1=\"128.4\" x2=\"20.7\" y2=\"133.3\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"18.0\" y1=\"110.0\" x2=\"11.0\" y2=\"110.0\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"25.6\" y1=\"91.6\" x2=\"20.7\" y2=\"86.7\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"44.0\" y1=\"84.0\" x2=\"44.0\" y2=\"77.0\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"62.4\" y1=\"91.6\" x2=\"67.3\" y2=\"86.7\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"74\" y1=\"110\" x2=\"168\" y2=\"110\" stroke=\"#dc2626\" stroke-width=\"4\"/><polygon points=\"176,110 168,113.6 168,106.4\" fill=\"#dc2626\"/><line x1=\"74\" y1=\"58\" x2=\"198\" y2=\"58\" stroke=\"#d97706\" stroke-width=\"3\"/><polygon points=\"206,58 198,61.6 198,54.4\" fill=\"#d97706\"/><line x1=\"74\" y1=\"162\" x2=\"198\" y2=\"162\" stroke=\"#d97706\" stroke-width=\"3\"/><polygon points=\"206,162 198,165.6 198,158.4\" fill=\"#d97706\"/><circle cx=\"244\" cy=\"110\" r=\"62\" fill=\"#60a5fa\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M209.9,88.3 Q237.8,69.69999999999999 259.5,94.5 Q250.2,116.2 225.4,113.1 Z\" fill=\"#4ade80\" stroke=\"#15803d\" stroke-width=\"1.5\"/><path d=\"M253.3,119.3 Q278.1,113.1 271.9,141 Q250.2,150.3 247.1,131.7 Z\" fill=\"#4ade80\" stroke=\"#15803d\" stroke-width=\"1.5\"/><circle cx=\"348\" cy=\"56\" r=\"24\" fill=\"#ea580c\"/><text x=\"348\" y=\"65\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Tia nắng Mặt Trời chiếu thẳng góc vào xích đạo và chiếu xiên trải rộng ở hai cực.",
    "en": "Sun rays hitting the Equator directly and spreading at an angle near the poles with a question mark."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
