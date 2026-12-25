/* [Claude] s2-seasons · Các mùa trong năm (grade 2, Tự nhiên và Xã hội). docs/LOP1-LOP2.md (grades 1–2 rules).
 * Topic from the TN&XH 2 programme (GDPT 2018), "Trái Đất và bầu trời". CHỜ ĐỐI CHIẾU SGK: it is NOT confirmed that the
 * Kết nối tri thức grade-2 book has this exact lesson; lesson name, number and wording have not been checked.
 * Wording from the Gemini draft (Gemini sua tieng Viet/tnxh-lop1-2/gemini-3-bai.md, s2-seasons), adapted to the schema.
 * Idea of the topic also in CK-12 1st Grade for Utah SEEd, 1.1.2 Time of Year (ideas only, nothing copied).
 * Medical fact checked for p-thin & a-winter: colds are caused by viruses, not directly by cold air (CDC, About Common
 * Cold, 2024: https://www.cdc.gov/common-cold/about/index.html; Johns Hopkins Medicine, Common Cold:
 * https://www.hopkinsmedicine.org/health/conditions-and-diseases/common-cold; NHS, Common cold:
 * https://www.nhs.uk/conditions/common-cold/). Hence thin clothes in cold air make you cold and unwell, without claiming
 * cold air directly causes a viral cold.
 * Facts kept simple and safe: Northern Viet Nam has four seasons (xuân, hạ, thu, đông); Southern Viet Nam has two (mùa mưa,
 * mùa khô); Central Viet Nam differs. Winter in the North is cold and "hầu như không có tuyết" (snow only rarely, on high
 * mountains such as Sa Pa). No months are given for any season. The map is a schematic outline; only the far North and the
 * far South are tinted, the middle is left grey on purpose (its climate is not part of this lesson).
 * Grade 2: picture answers, three options each (so the read-aloud "why wrong" gate has two real reasons); option pictures
 * show what the option says, never which one is right. Find-error marks are neutral grey.
 * All text and drawings are original.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var A = KL.widgets['s2-seasons/wardrobe'].art;
  var INK = '#1e293b', GREY = '#475569', NORTH = '#60a5fa', SOUTH = '#fb923c', LAND = '#e2e8f0';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) { return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>'; }
  function label(x, y, vi, en, size, fill, anchor) { return T(x, y, vi, en, { size: size || 26, weight: 800, fill: fill || INK, anchor: anchor }); }
  function mark(x, y, r, kind) {   // neutral grey tick / cross for "right / wrong" options (never red or green)
    if (kind === 'tick') return '<path d="M' + (x - r) + ',' + y + ' L' + (x - r * 0.3) + ',' + (y + r * 0.7) + ' L' + (x + r) + ',' + (y - r * 0.8) + '" stroke="' + GREY + '" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
    return '<path d="M' + (x - r) + ',' + (y - r) + ' L' + (x + r) + ',' + (y + r) + ' M' + (x + r) + ',' + (y - r) + ' L' + (x - r) + ',' + (y + r) + '" stroke="' + GREY + '" stroke-width="8" stroke-linecap="round"/>';
  }

  /* ---------- Viet Nam, schematic outline from approximate (longitude, latitude) points ---------- */
  var VN = [[102.15, 22.4], [102.6, 22.7], [103.2, 22.75], [103.97, 22.5], [104.6, 22.85], [105.3, 23.35], [106.0, 22.95], [106.7, 22.85], [106.6, 22.3],
    [106.8, 21.95], [107.98, 21.53], [107.1, 20.95], [106.7, 20.8], [106.55, 20.35], [106.15, 19.95], [105.9, 19.6], [105.75, 19.0], [105.75, 18.7],
    [106.1, 18.3], [106.4, 17.9], [106.65, 17.45], [107.1, 16.9], [107.6, 16.55], [108.2, 16.1], [108.7, 15.4], [108.9, 15.1], [109.1, 14.3],
    [109.25, 13.75], [109.45, 12.9], [109.2, 12.25], [109.2, 11.7], [109.0, 11.35], [108.6, 11.15], [108.1, 10.9], [107.6, 10.6], [107.05, 10.35],
    [106.75, 10.1], [106.6, 9.8], [106.25, 9.45], [105.85, 9.2], [105.4, 8.75], [104.75, 8.6], [104.85, 9.2], [104.85, 9.75], [105.05, 10.0],
    [104.48, 10.4], [104.9, 10.75], [105.3, 10.9], [106.0, 11.0], [106.15, 11.6], [106.5, 11.95], [107.5, 12.3], [107.55, 13.0], [107.45, 13.7],
    [107.55, 14.7], [107.7, 15.3], [107.25, 15.75], [107.2, 16.2], [106.8, 16.5], [106.55, 16.9], [106.0, 17.4], [105.6, 17.9], [105.1, 18.6],
    [104.5, 19.0], [103.95, 19.3], [104.4, 19.8], [104.6, 20.3], [104.1, 20.6], [103.6, 20.7], [103.2, 20.9], [102.9, 21.3], [102.8, 21.7], [102.5, 22.1]];
  var mapN = 0;
  /** Map with its top-left at (x, y), k user units per degree. hi: 'north' | 'south' | 'both' | null tints that part. */
  function vnMap(x, y, k, hi) {
    var pts = VN.map(function (p) { return (x + (p[0] - 102) * k).toFixed(1) + ',' + (y + (23.5 - p[1]) * k).toFixed(1); }).join(' ');
    var id = 's2s-vn' + (++mapN), o = '<defs><clipPath id="' + id + '"><polygon points="' + pts + '"/></clipPath></defs>';
    o += '<polygon points="' + pts + '" fill="' + LAND + '"/>';
    var yN = y + (23.5 - 19.2) * k, yS = y + (23.5 - 11.8) * k;   // tint north of ~19.2°N and south of ~11.8°N
    if (hi === 'north' || hi === 'both') o += '<rect clip-path="url(#' + id + ')" x="' + x + '" y="' + y + '" width="' + (8 * k) + '" height="' + (yN - y).toFixed(1) + '" fill="' + NORTH + '"/>';
    if (hi === 'south' || hi === 'both') o += '<rect clip-path="url(#' + id + ')" x="' + x + '" y="' + yS.toFixed(1) + '" width="' + (8 * k) + '" height="' + (15 * k) + '" fill="' + SOUTH + '"/>';
    return o + '<polygon points="' + pts + '" fill="none" stroke="#334155" stroke-width="2.5" stroke-linejoin="round"/>';
  }
  /** y (in the map) of a latitude */
  function latY(y, k, lat) { return y + (23.5 - lat) * k; }
  function lonX(x, k, lon) { return x + (lon - 102) * k; }

  /* ---------- small composites ---------- */
  var NORTH4 = ['spring', 'summer', 'autumn', 'winter'], SOUTH2 = ['rainy', 'dry'];
  function iconRow(list, cx, y, gap, s) {
    var o = '', x0 = cx - (list.length - 1) * gap / 2;
    list.forEach(function (season, i) { o += A.seasonIcon(season, x0 + i * gap, y, s); });
    return o;
  }
  /** Hook answer picture: a small map on the left, a north row and a south row of season icons on the right. */
  function regionsPic(northList, southList) {
    return pic(vnMap(6, 8, 6.8, 'both') + iconRow(northList, 107, 28, 25, 0.4) + iconRow(southList, 107, 92, 25, 0.4));
  }
  function seasonTile(season, x, y, w, h) {
    var fill = { spring: '#fce7f3', summer: '#fef9c3', autumn: '#ffedd5', winter: '#e0f2fe', rainy: '#dbeafe', dry: '#fef3c7' }[season];
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + fill + '" stroke="#cbd5e1" stroke-width="2"/>' + A.seasonIcon(season, x + w / 2, y + h / 2, 1.1);
  }
  /** A lesson card that shows the widget's scene (400 × 260). */
  function sceneCard(region, season, clothes, mood) { return '<svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg">' + A.scene(region, season, clothes, mood) + '</svg>'; }

  /* ---------- figures ---------- */
  var figHook = card(vnMap(40, 16, 15, 'both') +
    arrow(206, 44, lonX(40, 15, 106.4), latY(16, 15, 21.8), '#64748b', 4) + label(220, 52, 'Miền Bắc', 'The North', 28, '#1d4ed8', 'start') +
    arrow(206, 200, lonX(40, 15, 106.0), latY(16, 15, 10.5), '#64748b', 4) + label(220, 208, 'Miền Nam', 'The South', 28, '#c2410c', 'start') +
    T(290, 146, '?', '?', { size: 56, weight: 800, fill: GREY }), 260);

  var chainSpring = sceneCard('north', 'spring', 'tshirt', 'happy');
  var chainSummer = sceneCard('north', 'summer', 'tshirt', 'happy');
  var chainAutumn = sceneCard('north', 'autumn', 'tshirt', 'happy');
  var chainWinter = sceneCard('north', 'winter', 'coat', 'happy');
  var chainRainy = sceneCard('south', 'rainy', 'raincoat', 'happy');
  var chainDry = sceneCard('south', 'dry', 'tshirt', 'happy');

  function dressCard(weatherInner, clothes) { return card(weatherInner + A.child(290, 206, 1.15, clothes, 'happy'), 220); }
  var dressCold = dressCard(A.wind(110, 90, 1.3) + A.cloud(110, 160, 0.8, '#e2e8f0'), 'coat');
  var dressRain = dressCard(A.rainCloud(110, 80, 1.2) + A.rainCloud(150, 150, 0.6), 'raincoat');
  var dressHot = dressCard(A.sun(110, 100, 34), 'tshirt');

  var figSouthQ = card(vnMap(26, 10, 13.5, 'south') +
    '<rect x="170" y="20" width="100" height="176" rx="12" fill="#dbeafe" stroke="#64748b" stroke-width="2.5"/>' +
    A.rainCloud(220, 74, 0.72) + A.palm(220, 186, 0.42) +
    '<rect x="284" y="20" width="100" height="176" rx="12" fill="#fef3c7" stroke="#64748b" stroke-width="2.5"/>' +
    A.sun(334, 72, 20, '#ea580c') + A.palm(334, 186, 0.42) +
    '<path d="M294,186 l22,4 l22,-4 l24,4" stroke="#92400e" stroke-width="3" fill="none"/>', 220);
  var figNorthQ = card(vnMap(32, 10, 13.5, 'north') +
    '<rect x="180" y="20" width="196" height="176" rx="12" fill="#cbd5e1" stroke="#64748b" stroke-width="2.5"/>' +
    A.tree(240, 186, 0.82, 'winter') + A.wind(326, 86, 0.95) + A.cloud(316, 48, 0.65, '#e2e8f0'), 220);

  var figSummary = (function () {
    var box = function (x, y) { return '<rect x="' + x + '" y="' + y + '" width="180" height="184" rx="14" fill="#fff" stroke="#cbd5e1" stroke-width="2.5"/>'; };
    var o = box(14, 14) + iconRow(NORTH4, 104, 72, 38, 0.56) + label(104, 148, 'Bắc: 4 mùa', 'North: 4', 26);
    o += box(206, 14) + iconRow(SOUTH2, 296, 72, 62, 0.76) + label(296, 148, 'Nam: 2 mùa', 'South: 2', 26);
    o += box(14, 212) + A.g(54, 272, 0.62, A.sun(0, 0, 14)) + A.rainCloud(104, 266, 0.46) + A.wind(152, 272, 0.55) + label(104, 346, 'Trời thay đổi', 'Weather shifts', 26);
    o += box(206, 212) + A.garment('coat', 246, 272, 0.5) + A.garment('tshirt', 296, 272, 0.5) + A.garment('raincoat', 346, 276, 0.5) + label(296, 346, 'Mặc hợp mùa', 'Dress to fit', 26);
    return card(o, 412);
  })();

  var kpWeather = card(A.sun(80, 90, 34) + A.rainCloud(200, 70, 1) + A.wind(320, 90, 1.2), 180);
  var kpNorth = card(NORTH4.map(function (s, i) { return seasonTile(s, 16 + i * 94, 40, 86, 100); }).join(''), 180);
  var kpSouth = card(SOUTH2.map(function (s, i) { return seasonTile(s, 70 + i * 140, 30, 120, 120); }).join(''), 180);
  var kpDress = card(A.garment('coat', 80, 92, 1.3) + A.garment('tshirt', 200, 92, 1.3) + A.garment('raincoat', 320, 100, 1.3), 180);

  var figFourQ = (function () {
    var o = '', cx = 200, cy = 110, r = 92, fills = ['#fce7f3', '#fef9c3', '#ffedd5', '#e0f2fe'];
    for (var i = 0; i < 4; i++) {
      var a0 = -Math.PI / 2 + i * Math.PI / 2, a1 = a0 + Math.PI / 2;
      o += '<path d="M' + cx + ',' + cy + ' L' + (cx + r * Math.cos(a0)).toFixed(1) + ',' + (cy + r * Math.sin(a0)).toFixed(1) + ' A' + r + ',' + r + ' 0 0,1 ' + (cx + r * Math.cos(a1)).toFixed(1) + ',' + (cy + r * Math.sin(a1)).toFixed(1) + ' Z" fill="' + fills[i] + '" stroke="#64748b" stroke-width="3"/>';
      var am = a0 + Math.PI / 4;
      o += A.seasonIcon(NORTH4[i], Number((cx + r * 0.56 * Math.cos(am)).toFixed(1)), Number((cy + r * 0.56 * Math.sin(am)).toFixed(1)), 0.72);
    }
    return card(o, 220);
  })();
  var figMinh = card(A.child(110, 210, 1.1, 'tshirt', 'ok') +
    '<path d="M170,30 H370 Q386,30 386,46 V140 Q386,156 370,156 H200 L170,180 L182,156 Q170,156 170,140 Z" fill="#fff" stroke="#94a3b8" stroke-width="3"/>' +
    A.snowflake(218, 92, 1.3) + A.snowflake(278, 112, 1) + A.snowflake(336, 86, 1.3), 220);
  var figThinShirt = card('<rect x="30" y="24" width="170" height="150" rx="8" fill="#cbd5e1" stroke="#475569" stroke-width="5"/><path d="M115,24 V174 M30,99 H200" stroke="#475569" stroke-width="4"/>' +
    A.wind(80, 62, 0.8) + A.wind(158, 136, 0.8) +
    '<rect x="250" y="120" width="110" height="14" rx="4" fill="#a16207"/><rect x="256" y="134" width="10" height="66" fill="#a16207"/><rect x="344" y="134" width="10" height="66" fill="#a16207"/><rect x="340" y="40" width="14" height="94" rx="4" fill="#a16207"/>' +
    A.garment('tshirt', 300, 92, 0.9), 220);
  var figSummerDay = sceneCard('north', 'summer', 'none', 'ok');
  var figRainDoor = card('<rect x="20" y="20" width="200" height="180" rx="10" fill="#94a3b8"/>' + A.cloud(90, 60, 0.9, '#64748b') + A.cloud(160, 52, 0.7, '#64748b') +
    '<rect x="20" y="20" width="200" height="180" rx="10" fill="none" stroke="#78350f" stroke-width="8"/>' +
    '<path d="M50,100 l-8,18 M90,120 l-8,18 M130,96 l-8,18 M170,124 l-8,18 M70,150 l-8,18 M150,160 l-8,18 M190,90 l-8,18" stroke="#1d4ed8" stroke-width="4" stroke-linecap="round"/>' +
    '<rect x="318" y="96" width="40" height="54" rx="8" fill="#2563eb" stroke="#1e3a8a" stroke-width="3"/>' + A.child(296, 206, 1.1, 'none', 'ok'), 220);
  var figWardrobe = card('<rect x="16" y="24" width="140" height="120" rx="10" fill="#cbd5e1"/>' + A.wind(86, 84, 1.0) +
    '<rect x="16" y="24" width="140" height="120" rx="10" fill="none" stroke="#475569" stroke-width="6"/>' +
    '<rect x="250" y="30" width="130" height="180" rx="8" fill="#d6a77a" stroke="#78350f" stroke-width="4"/><path d="M315,30 V210" stroke="#78350f" stroke-width="4"/><circle cx="306" cy="120" r="4" fill="#78350f"/><circle cx="324" cy="120" r="4" fill="#78350f"/>' +
    A.child(205, 212, 1.0, 'none', 'ok'), 220);

  /* option pictures (160 × 120) */
  var picNorth4 = pic(iconRow(NORTH4, 80, 60, 37, 0.6));
  var picWeather4 = pic(A.rainCloud(28, 54, 0.4) + A.g(64, 60, 0.5, A.sun(0, 0, 14)) + A.wind(102, 60, 0.5) + A.storm(138, 60, 0.5));
  var picSouth2 = pic(A.rainCloud(46, 50, 0.65) + A.g(118, 60, 0.8, A.sun(0, 0, 14, '#ea580c')));
  var picOneSun = pic(A.sun(80, 60, 26, '#ea580c'));
  var picColdWind = pic(A.tree(56, 112, 0.7, 'winter') + A.wind(118, 60, 0.9));
  var picSnowAll = pic('<rect width="160" height="120" rx="14" fill="#cbd5e1"/><path d="M0,84 Q40,70 80,82 Q120,70 160,82 V106 Q160,120 146,120 H14 Q0,120 0,106 Z" fill="#fff" stroke="#94a3b8" stroke-width="2"/>' +
    A.snowflake(30, 36, 0.6) + A.snowflake(80, 24, 0.7) + A.snowflake(128, 40, 0.6) + A.snowflake(56, 62, 0.5) + A.snowflake(108, 66, 0.5));
  var picKid = function (inner) { return pic(A.child(44, 112, 0.6, 'tshirt', 'ok') + inner); };
  var picSunHat = pic('<ellipse cx="80" cy="76" rx="58" ry="18" fill="#fde68a" stroke="#a16207" stroke-width="3"/><path d="M46,72 Q46,30 80,30 Q114,30 114,72 Z" fill="#fef08a" stroke="#a16207" stroke-width="3"/><path d="M48,66 Q80,74 112,66" stroke="#ea580c" stroke-width="5" fill="none"/>');
  var picClothJacket = pic('<path d="M58,24 H102 L126,38 L134,82 L120,84 L114,54 L114,98 H46 V54 L40,84 L26,82 L34,38 Z" fill="#93c5fd" stroke="#1e40af" stroke-width="3" stroke-linejoin="round"/><path d="M80,24 V98" stroke="#1e40af" stroke-width="3"/>');
  var picThinLong = pic('<path d="M62,24 Q80,34 98,24 L126,38 L134,82 L120,84 L114,54 L114,96 H46 V54 L40,84 L26,82 L34,38 Z" fill="#e0f2fe" stroke="#0369a1" stroke-width="3" stroke-linejoin="round"/><path d="M80,30 V96" stroke="#0369a1" stroke-width="2"/><circle cx="85" cy="48" r="2.5" fill="#0369a1"/><circle cx="85" cy="66" r="2.5" fill="#0369a1"/>');

  var lesson = {
    id: 's2-seasons',
    version: 3,
    minutes: 15,
    summary: q('Vì sao bạn ở miền Bắc mặc áo ấm, bạn ở miền Nam lại mặc áo mưa?', 'Why does a child in the North wear a warm coat while a child in the South wears a raincoat?'),
    terms: [
      { vi: 'mùa xuân', en: 'spring', note: q('Trời ấm dần, cây ra lộc, hoa nở.', 'It gets warmer; buds and flowers come out.') },
      { vi: 'mùa hạ', en: 'summer', note: q('Mùa nắng nhiều, trời nóng nhất năm.', 'The sunny, hottest season of the year.') },
      { vi: 'mùa thu', en: 'autumn', note: q('Trời mát, lá vàng rơi.', 'Cool weather; yellow leaves fall.') },
      { vi: 'mùa đông', en: 'winter', note: q('Trời trở lạnh, nhiều cây rụng lá.', 'Chilly weather; many trees lose leaves.') },
      { vi: 'mùa mưa', en: 'rainy season', note: q('Mùa có nhiều mưa ở miền Nam.', 'The season with lots of rain in the South.') },
      { vi: 'mùa khô', en: 'dry season', note: q('Mùa ít mưa, nắng nhiều ở miền Nam.', 'The season with little rain and lots of sun in the South.') },
      { vi: 'thời tiết', en: 'weather' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Trường Tiểu học Bàu Sen  - Phường Chợ Quán', verified: '2026-12-16',
        title: { vi: 'Hoạt hình chọn trang phục và sinh hoạt theo từng mùa', en: 'Animated guide to dressing and habits by season' },
        url: 'https://www.youtube.com/watch?v=_TyjMEFfIrQ' },
      { kind: 'video', lang: 'vi', source: 'Giáo dục số - GDS Media', verified: '2026-12-16',
        title: { vi: 'Khác biệt bốn mùa miền Bắc và hai mùa miền Nam', en: 'Four northern seasons vs. two southern seasons' },
        url: 'https://www.youtube.com/watch?v=7z5KRAsKkpc' },
      { kind: 'video', lang: 'vi', source: '10 Phút Học Bài TV', verified: '2026-12-16',
        title: { vi: 'Thực hành chọn quần áo, đồ dùng phù hợp từng mùa', en: 'Practicing how to pick clothes and gear by season' },
        url: 'https://www.youtube.com/watch?v=ZtC088pUFxQ' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Bốn mùa bằng tiếng Anh', 'The four seasons for kids'), url: searchUrl('four seasons for kids') }
    ],
    steps: {
      hook: {
        scenario: q('Bạn Bin ở miền Bắc, bạn Na ở miền Nam.', 'Bin lives in the North, Na lives in the South.'),
        figure: { svg: figHook, alt: q('Bản đồ Việt Nam: phần miền Bắc tô xanh, phần miền Nam tô cam, bên cạnh có dấu hỏi.', 'A map of Viet Nam: the North in blue, the South in orange, and a question mark.') },
        prompt: q('Cả nước Việt Nam có các mùa giống nhau không?', 'Does all of Viet Nam have the same seasons?'),
        options: [
          { text: q('Đều có bốn mùa', 'All have four'), svg: regionsPic(NORTH4, NORTH4), alt: q('Bản đồ nhỏ, miền Bắc và miền Nam đều có bốn hình mùa.', 'A small map; the North and the South both show four season pictures.') },
          { text: q('Không, mỗi miền khác nhau', 'No, regions differ'), svg: regionsPic(NORTH4, SOUTH2), alt: q('Bản đồ nhỏ, miền Bắc có bốn hình mùa, miền Nam có hai hình mùa.', 'A small map; the North shows four season pictures, the South two.') },
          { text: q('Đều có hai mùa', 'All have two'), svg: regionsPic(SOUTH2, SOUTH2), alt: q('Bản đồ nhỏ, miền Bắc và miền Nam đều có hai hình mưa và nắng.', 'A small map; the North and the South both show rain and sun.') }
        ],
        answer: 1,
        reveal: q('Không giống nhau. Miền Bắc có bốn mùa rõ rệt, miền Nam có hai mùa, còn miền Trung lại có nét riêng.', 'Not the same. The North has four distinct seasons, the South has two, and Central Viet Nam has its own pattern.')
      },
      explore: {
        intro: q('Con chọn miền, chọn mùa, rồi chọn áo cho bạn nhỏ.', 'Pick a region and a season, then choose clothes for the child.'),
        widget: 's2-seasons/wardrobe',
        tasks: [
          { id: 'winter', text: q('Chọn Miền Bắc, chạm Đông, rồi chọn áo cho bạn nhỏ.', 'Pick the North, tap Winter, then choose clothes.'), auto: true },
          { id: 'rainy', text: q('Chọn Miền Nam, chạm Mùa mưa, rồi chọn áo.', 'Pick the South, tap Rainy season, then choose clothes.'), auto: true },
          { id: 'summer', text: q('Chọn Miền Bắc, chạm Hạ, rồi chọn áo.', 'Pick the North, tap Summer, then choose clothes.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Miền Bắc có bốn mùa', 'The North has four seasons'), items: [
            { text: q('Mùa xuân ấm dần, cây ra lộc.', 'Spring gets warmer and buds open.'), svg: chainSpring, alt: q('Cây có hoa hồng, trời xanh nhạt, nắng dịu.', 'A tree with pink flowers, a pale blue sky, soft sun.') },
            { text: q('Mùa hạ trời nắng, nóng nhất năm.', 'Summer is sunny, the hottest season.'), svg: chainSummer, alt: q('Mặt Trời to, cây xanh có hoa đỏ, bạn nhỏ mặc áo thun.', 'A big sun, a green tree with red flowers, a child in a T-shirt.') },
            { text: q('Mùa thu trời mát, lá vàng rơi.', 'Autumn is cool; yellow leaves fall.'), svg: chainAutumn, alt: q('Cây lá vàng, lá rơi trong gió.', 'A tree with yellow leaves, leaves falling.') },
            { text: q('Mùa đông trời trở lạnh, cây rụng lá.', 'Winter turns chilly and trees lose leaves.'), svg: chainWinter, alt: q('Cây trụi lá, trời xám, gió thổi, bạn nhỏ mặc áo khoác ấm.', 'A bare tree, a grey sky, wind, a child in a warm coat.') }
          ] },
          { type: 'chain', title: q('Miền Nam có hai mùa', 'The South has two seasons'), items: [
            { text: q('Mùa mưa: trời mưa nhiều.', 'Rainy season: lots of rain.'), svg: chainRainy, alt: q('Mây xám, mưa rơi, cây dừa, bạn nhỏ mặc áo mưa.', 'Grey clouds, rain, a coconut palm, a child in a raincoat.') },
            { text: q('Mùa khô: ít mưa, nắng nhiều.', 'Dry season: little rain, lots of sun.'), svg: chainDry, alt: q('Nắng to, đất khô, cây dừa, bạn nhỏ mặc áo thun.', 'Strong sun, dry ground, a coconut palm, a child in a T-shirt.') }
          ] },
          { type: 'check', question: {
            id: 'w-south', type: 'mcq', prompt: q('Nhìn hai hình bên bản đồ, miền Nam có những mùa nào?', 'Look at the two pictures by the map. Which seasons does the South have?'),
            figure: { svg: figSouthQ, alt: q('Bản đồ tô cam miền Nam và hai hình: mây mưa trên cây dừa, nắng to trên đất khô.', 'Map with the South in orange and two scenes: rain clouds over a palm, strong sun over dry ground.') },
            options: [
              { text: q('Xuân, hạ, thu và đông', 'Spring, summer, autumn, winter'), svg: picNorth4, alt: q('Bốn hình: hoa, Mặt Trời, lá vàng, mũ len.', 'Four pictures: a flower, the Sun, a yellow leaf, a wool hat.'), feedback: q('Đó là bốn mùa ở miền Bắc. Con nhìn lại hai bức tranh của miền Nam xem có mấy mùa?', 'Those four are in the North. Look again at the two pictures for the South.') },
              { text: q('Mùa mưa và mùa khô', 'Rainy and dry seasons'), svg: picSouth2, alt: q('Đám mây mưa và Mặt Trời.', 'A rain cloud and the Sun.'), correct: true, feedback: q('Đúng rồi. Miền Nam có mùa mưa và mùa khô.', 'Right. Southern Viet Nam has a rainy season and a dry season.') },
              { text: q('Chỉ có một mùa nóng', 'Only one hot season'), svg: picOneSun, alt: q('Chỉ một Mặt Trời.', 'Just one Sun.'), feedback: q('Trời miền Nam ấm quanh năm, nhưng con nhìn hình bên trái xem còn có thời tiết gì nữa?', 'The South is warm all year, yet look at the left picture: what else happens?') }
            ],
            explain: q('Miền Nam có mùa mưa và mùa khô.', 'Southern Viet Nam has a rainy season and a dry season.')
          } },
          { type: 'callout', kind: 'myth', text: q('Có bạn nghĩ cả nước đều có mùa giống nhau. Miền Bắc bốn mùa, miền Nam hai mùa, còn miền Trung lại khác.', 'Some think all of Viet Nam shares the same seasons. The North has four, the South two, and Central Viet Nam differs.') },
          { type: 'chain', title: q('Mặc theo thời tiết', 'Dress for the weather'), items: [
            { text: q('Trời lạnh: mặc áo khoác ấm.', 'Cold: wear a warm coat.'), svg: dressCold, alt: q('Gió lạnh, bạn nhỏ mặc áo khoác, đội mũ len.', 'Cold wind; a child in a coat and a wool hat.') },
            { text: q('Trời mưa: mặc áo mưa.', 'Rain: wear a raincoat.'), svg: dressRain, alt: q('Mây mưa, bạn nhỏ mặc áo mưa.', 'Rain clouds; a child in a raincoat.') },
            { text: q('Trời nóng: mặc áo thun mát.', 'Hot: wear a cool T-shirt.'), svg: dressHot, alt: q('Mặt Trời to, bạn nhỏ mặc áo thun.', 'A big sun; a child in a T-shirt.') }
          ] },
          { type: 'check', question: {
            id: 'w-winter', type: 'mcq', prompt: q('Nhìn hình miền Bắc vào mùa đông, trời lúc này thế nào?', 'Look at the North in winter. What is the weather like?'),
            figure: { svg: figNorthQ, alt: q('Bản đồ tô xanh miền Bắc và hình cây trụi lá dưới mây xám và luồng gió thổi.', 'Map with the North in blue and a bare tree under grey clouds with blowing wind.') },
            options: [
              { text: q('Lạnh, có gió rét', 'Cold with chilly wind'), svg: picColdWind, alt: q('Cây trụi lá và gió thổi.', 'A bare tree and wind.'), correct: true, feedback: q('Đúng rồi. Mùa đông miền Bắc lạnh và có gió rét.', 'Right. Winter in the North is cold with chilly wind.') },
              { text: q('Tuyết rơi trắng trời', 'Snow falls everywhere'), svg: picSnowAll, alt: q('Mặt đất trắng và nhiều bông tuyết.', 'White ground and many snowflakes.'), feedback: q('Con nhìn hình xem có tuyết rơi không? Mùa đông miền Bắc hầu như không có tuyết.', 'Do you see snow in the picture? Winter in the North almost never snows.') },
              { text: q('Nắng nóng cả ngày', 'Hot and sunny all day'), svg: picOneSun, alt: q('Một Mặt Trời to.', 'A big Sun.'), feedback: q('Hình có mây xám, gió và cây trụi lá. Con đoán xem trời lúc đó nóng hay lạnh?', 'The picture shows grey clouds, wind and bare branches. Is it hot or cold?') }
            ],
            explain: q('Mùa đông miền Bắc lạnh, có gió rét, hầu như không có tuyết.', 'Winter in the North is cold and windy, and it almost never snows.')
          } }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn ô: miền Bắc bốn mùa, miền Nam hai mùa, thời tiết thay đổi theo mùa, mặc áo hợp mùa.', 'Four boxes: North 4 seasons, South 2 seasons, weather shifts, dress to fit.') },
        keyPoints: [
          { text: q('Mỗi mùa thời tiết khác nhau.', 'Each season has its own weather.'), svg: kpWeather, alt: q('Mặt Trời, mây mưa và gió.', 'The Sun, a rain cloud and wind.') },
          { text: q('Miền Bắc có bốn mùa.', 'The North has four seasons.'), svg: kpNorth, alt: q('Bốn ô: hoa xuân, Mặt Trời mùa hạ, lá vàng mùa thu, mũ len mùa đông.', 'Four boxes: a spring flower, the summer Sun, an autumn leaf, a winter wool hat.') },
          { text: q('Miền Nam có hai mùa.', 'The South has two seasons.'), svg: kpSouth, alt: q('Hai ô: mây mưa và Mặt Trời.', 'Two boxes: a rain cloud and the Sun.') },
          { text: q('Ăn mặc đổi theo mùa.', 'Clothes change with the season.'), svg: kpDress, alt: q('Áo khoác ấm, áo thun và áo mưa.', 'A warm coat, a T-shirt and a raincoat.') }
        ]
      },
      practice: {
        questions: [
          { id: 'p-four', type: 'mcq', kind: 'explain',
            prompt: q('Nhìn bốn dấu hiệu trong vòng tròn, đó là bốn mùa nào?', 'Look at the four signs in the circle. Which four seasons are they?'),
            figure: { svg: figFourQ, alt: q('Vòng tròn chia bốn phần: hoa nở, Mặt Trời nắng, lá vàng, mũ len ấm.', 'A circle in four parts: a blossom, bright sun, yellow leaf, warm wool hat.') },
            options: [
              { text: q('Mưa, nắng, gió, bão', 'Rain, sun, wind, storm'), svg: picWeather4, alt: q('Mây mưa, Mặt Trời, gió và cơn bão xoáy.', 'A rain cloud, the Sun, wind and a swirling storm.'), feedback: q('Mưa, nắng, gió, bão là thời tiết từng ngày. Con gọi tên bốn mùa trong năm nhé.', 'Rain, sun, wind and storm are daily weather. Name the four seasons of the year.') },
              { text: q('Mùa mưa và mùa khô', 'Rainy and dry seasons'), svg: picSouth2, alt: q('Đám mây mưa và Mặt Trời.', 'A rain cloud and the Sun.'), feedback: q('Hình có tới bốn ô khác nhau: hoa nở, nắng to, lá vàng, mũ len. Đó là bốn mùa nào?', 'The circle has four different scenes: blossom, sun, yellow leaf, wool hat. Which four?') },
              { text: q('Xuân, hạ, thu, đông', 'Spring, summer, autumn, winter'), svg: picNorth4, alt: q('Bốn hình: hoa, Mặt Trời, lá vàng, mũ len.', 'Four pictures: a flower, the Sun, a yellow leaf, a wool hat.'), correct: true, feedback: q('Đúng rồi. Bốn dấu hiệu đó là xuân, hạ, thu, đông ở miền Bắc.', 'Right. Those four signs are spring, summer, autumn and winter.') }
            ],
            explain: q('Miền Bắc có bốn mùa: xuân, hạ, thu và đông.', 'Northern Viet Nam has four seasons: spring, summer, autumn and winter.') },
          { id: 'p-snow', type: 'mcq', kind: 'find-error',
            prompt: q('Bạn Minh nói mùa đông ở đâu cũng có tuyết. Đúng không?', 'Minh says winter brings snow everywhere. Is that right?'),
            figure: { svg: figMinh, alt: q('Bạn Minh và bóng nói có bông tuyết.', 'Minh with a speech bubble showing snowflakes.') },
            options: [
              { text: q('Minh nói đúng', 'Minh is right'), svg: pic(A.child(50, 112, 0.6, 'tshirt', 'ok') + mark(112, 60, 26, 'tick')), alt: q('Bạn Minh và dấu tích màu xám.', 'Minh and a grey tick.'), feedback: q('Con nhớ lại mùa đông miền Bắc xem: có phải nơi nào cũng có tuyết rơi không?', 'Think of winter in the North: does snow fall everywhere there?') },
              { text: q('Minh nói sai', 'Minh is wrong'), svg: pic(A.child(50, 112, 0.6, 'tshirt', 'ok') + mark(112, 60, 24, 'cross')), alt: q('Bạn Minh và dấu chéo màu xám.', 'Minh and a grey cross.'), correct: true, feedback: q('Đúng rồi. Mùa đông miền Bắc lạnh nhưng hầu như không có tuyết, chỉ hiếm gặp trên núi cao như Sa Pa.', 'Right. Winter in the North is cold yet almost never snows, only rarely on high peaks like Sa Pa.') }
            ],
            explain: q('Mùa đông trời lạnh, nhưng không phải nơi nào cũng có tuyết rơi.', 'Winter is cold, but it does not snow everywhere.') },
          { id: 'p-thin', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu trời mùa đông lạnh mà con mặc áo mỏng thì sao?', 'If you wear thin clothes in cold winter, what happens?'),
            figure: { svg: figThinShirt, alt: q('Ngoài cửa sổ gió lạnh, chiếc áo thun mỏng để trên ghế.', 'Cold wind outside the window; a thin T-shirt on a chair.') },
            options: [
              { text: q('Trời tự ấm lên', 'The weather turns warm'), svg: pic('<rect x="66" y="14" width="20" height="78" rx="10" fill="#fff" stroke="#475569" stroke-width="3"/><rect x="71" y="24" width="10" height="68" rx="5" fill="#ef4444"/><circle cx="76" cy="96" r="14" fill="#ef4444" stroke="#475569" stroke-width="3"/>' + A.sun(124, 40, 12)), alt: q('Nhiệt kế lên cao và Mặt Trời.', 'A thermometer going up and the Sun.'), feedback: q('Áo con mặc có làm gió ngoài cửa sổ hết lạnh được không? Con nghĩ lại nhé.', 'Can a thin shirt make the cold wind outside stop? Think again.') },
              { text: q('Con bị lạnh, dễ ốm', 'You get cold, feel unwell'), svg: picKid(A.wind(118, 52, 0.7) + '<path d="M18,40 q-6,8 0,16 M70,40 q6,8 0,16" stroke="#38bdf8" stroke-width="3" fill="none" stroke-linecap="round"/>'), alt: q('Bạn nhỏ mặc áo mỏng, run vì gió lạnh.', 'A child in thin clothes shivering in the cold wind.'), correct: true, feedback: q('Đúng rồi. Áo mỏng không giữ ấm được, con dễ bị lạnh và mệt.', 'Right. Thin clothes do not keep you warm, so you get cold and unwell.') },
              { text: q('Cơ thể vẫn thấy ấm áp', 'Your body stays warm inside'), svg: pic(A.child(52, 112, 0.6, 'tshirt', 'happy') + A.sun(118, 44, 14)), alt: q('Bạn nhỏ mặc áo mỏng, cười vui.', 'A smiling child in thin clothes.'), feedback: q('Ngoài trời đang có gió lạnh mà mặc áo thun mỏng thì cơ thể có giữ ấm được không?', 'With cold wind outside, can a thin T-shirt keep your body warm?') }
            ],
            explain: q('Trời lạnh, mặc ấm giúp con giữ ấm cơ thể.', 'In cold weather, warm clothes keep your body warm.') },
          { id: 'p-summer', type: 'mcq', kind: 'real-world',
            prompt: q('Mùa hạ trời nắng nóng. Việc nào hợp nhất?', 'Summer is hot and sunny. Which fits best?'),
            figure: { svg: figSummerDay, alt: q('Trời nắng to, cây xanh có hoa đỏ.', 'A strong sun and a green tree with red flowers.') },
            options: [
              { text: q('Mặc áo len ra sân', 'Wear wool outside'), svg: pic(A.child(56, 112, 0.6, 'coat', 'hot') + A.sun(122, 36, 14)), alt: q('Bạn nhỏ mặc áo dày dưới trời nắng.', 'A child in thick clothes under the sun.'), feedback: q('Trời đang nắng gắt, mặc áo len sẽ rất bí và nóng. Con chọn việc mát hơn nhé.', 'Under a hot sun, wool makes you sweaty and tired. Pick something cooler.') },
              { text: q('Đắp chăn dày ngoài sân', 'A thick blanket outside'), svg: pic('<path d="M24,110 Q20,50 56,40 Q92,50 88,110 Z" fill="#a78bfa" stroke="#5b21b6" stroke-width="3"/><circle cx="56" cy="36" r="14" fill="#fcd9b6" stroke="#9a3412" stroke-width="3"/>' + A.sun(124, 36, 14)), alt: q('Bạn nhỏ trùm chăn dày dưới trời nắng.', 'A child wrapped in a thick blanket under the sun.'), feedback: q('Chăn dày dùng để giữ ấm lúc trời lạnh. Ngày nắng nóng con chọn việc nào mát hơn?', 'Thick blankets keep you warm in the cold. What feels cool on a hot day?') },
              { text: q('Đi bơi cùng bố mẹ', 'Swim with parents'), svg: pic('<rect x="10" y="64" width="140" height="46" rx="10" fill="#7dd3fc" stroke="#0369a1" stroke-width="3"/><circle cx="50" cy="60" r="12" fill="#fcd9b6" stroke="#9a3412" stroke-width="3"/><circle cx="84" cy="62" r="9" fill="#fcd9b6" stroke="#9a3412" stroke-width="3"/><circle cx="114" cy="58" r="12" fill="#fcd9b6" stroke="#9a3412" stroke-width="3"/><path d="M20,80 q10,-6 20,0 t20,0 t20,0 t20,0 t20,0 t20,0" stroke="#fff" stroke-width="3" fill="none"/>' + A.g(136, 26, 0.6, A.sun(0, 0, 14))), alt: q('Ba người đang bơi trong hồ nước.', 'Three people swimming in a pool.'), correct: true, feedback: q('Đúng rồi. Trời nóng, đi bơi cùng bố mẹ vừa mát vừa an toàn.', 'Right. On a hot day, swimming with parents is cool and safe.') }
            ],
            explain: q('Mỗi mùa thời tiết khác nhau, nên việc vui chơi cũng đổi theo.', 'Each season has its own weather, so our activities change too.') }
        ]
      },
      apply: {
        intro: q('Chuẩn bị đồ dùng theo mùa.', 'Get ready for each season.'),
        questions: [
          { id: 'a-rain', type: 'mcq', kind: 'real-world',
            prompt: q('Mùa mưa ở miền Nam, con nhớ mang gì đi học?', 'In the Southern rainy season, what do you bring to school?'),
            figure: { svg: figRainDoor, alt: q('Bạn nhỏ đeo cặp ở cửa, ngoài trời mây xám.', 'A child with a school bag at the door; grey clouds outside.') },
            options: [
              { text: q('Áo mưa hoặc ô', 'Raincoat or umbrella'), svg: pic(A.garment('raincoat', 50, 66, 0.8) + '<path d="M96,56 Q122,22 148,56 Z" fill="#2563eb" stroke="#1e3a8a" stroke-width="3"/><path d="M122,56 V96 q0,8 -8,8" stroke="#1e3a8a" stroke-width="4" fill="none" stroke-linecap="round"/>'), alt: q('Chiếc áo mưa và chiếc ô.', 'A raincoat and an umbrella.'), correct: true, feedback: q('Đúng rồi. Áo mưa hoặc ô giúp con không bị ướt khi trời mưa.', 'Right. A raincoat or an umbrella keeps you dry in the rain.') },
              { text: q('Mũ vải rộng vành', 'A wide cloth sunhat'), svg: picSunHat, alt: q('Chiếc mũ vải rộng vành.', 'A wide cloth sunhat.'), feedback: q('Mũ vải che nắng tốt nhưng gặp mưa to sẽ thấm ướt hết. Con chọn đồ chống nước nhé.', 'A cloth hat blocks sun, yet heavy rain soaks right through it. Pick waterproof gear.') },
              { text: q('Áo khoác vải', 'A light cloth jacket'), svg: picClothJacket, alt: q('Chiếc áo khoác vải xanh.', 'A blue cloth jacket.'), feedback: q('Áo khoác vải gặp mưa sẽ thấm nước rất nhanh. Con chọn đồ che mưa không thấm nhé.', 'A cloth jacket gets wet fast in the rain. Pick gear that keeps water out.') }
            ],
            explain: q('Mang áo mưa hoặc ô giúp con không bị ướt khi trời mưa.', 'A raincoat or an umbrella keeps you dry when it rains.') },
          { id: 'a-winter', type: 'mcq', kind: 'real-world',
            prompt: q('Trời mùa đông lạnh, con mặc gì khi ra ngoài?', 'It is a cold winter day. What do you wear outside?'),
            figure: { svg: figWardrobe, alt: q('Ngoài cửa sổ gió lạnh, bên cạnh là tủ quần áo.', 'Cold wind outside the window, and a wardrobe.') },
            options: [
              { text: q('Áo thun cộc tay', 'A short T-shirt'), svg: pic(A.garment('tshirt', 80, 62, 0.95)), alt: q('Chiếc áo thun cộc tay.', 'A short-sleeve T-shirt.'), feedback: q('Áo thun cộc tay để hở tay và rất mỏng. Trời gió lạnh con chọn đồ giữ ấm hơn nhé.', 'A short T-shirt is thin and bare-armed. Pick warmer clothes for cold wind.') },
              { text: q('Áo sơ mi dài tay mỏng', 'A thin long-sleeve shirt'), svg: picThinLong, alt: q('Chiếc áo sơ mi dài tay mỏng.', 'A thin long-sleeve shirt.'), feedback: q('Áo dài tay nhưng vải mỏng vẫn không chắn được gió lạnh. Con chọn đồ dày hơn nhé.', 'Long sleeves alone are too thin to block chilly wind. Pick thicker, warmer gear.') },
              { text: q('Áo khoác ấm và mũ', 'A warm coat and a hat'), svg: pic(A.garment('coat', 52, 66, 0.82) + A.hat(124, 64, 0.8)), alt: q('Áo khoác ấm và mũ len.', 'A warm coat and a wool hat.'), correct: true, feedback: q('Đúng rồi. Áo khoác dày và mũ len giữ ấm cho cơ thể con.', 'Right. A warm coat and wool hat keep your body warm.') }
            ],
            explain: q('Mặc đủ ấm khi trời lạnh giúp con giữ ấm cơ thể.', 'Dressing warmly in cold weather keeps your body warm.') }
        ],
        mission: q('Sáng mai con xem trời thế nào, rồi tự chọn áo cho hợp nhé.', 'Tomorrow morning, look at the weather and choose clothes that fit.')
      },
      review: {
        cards: [
          { id: 'c-north', front: q('Miền Bắc có mấy mùa trong năm?', 'How many seasons does the North have?'), back: q('Bốn mùa: xuân, hạ, thu, đông.', 'Four: spring, summer, autumn, winter.'), figure: { svg: kpNorth, alt: q('Bốn ô mùa xuân, hạ, thu, đông.', 'Four boxes: spring, summer, autumn, winter.') } },
          { id: 'c-south', front: q('Miền Nam có mấy mùa trong năm?', 'How many seasons does the South have?'), back: q('Hai mùa: mùa mưa và mùa khô.', 'Two: a rainy season and a dry season.'), figure: { svg: kpSouth, alt: q('Hai ô mùa mưa và mùa khô.', 'Two boxes: rainy and dry.') } },
          { id: 'c-weather', front: q('Thời tiết các mùa có giống nhau không?', 'Is the weather the same in every season?'), back: q('Không, mỗi mùa có thời tiết khác nhau.', 'No, each season has its own weather.') },
          { id: 'c-cold', front: q('Mùa đông trời lạnh, con nên mặc gì?', 'What should you wear in cold winter?'), back: q('Áo khoác ấm, mũ, khăn quàng.', 'A warm coat, a hat and a scarf.') },
          { id: 'c-rain', front: q('Đi học mùa mưa, con cần mang gì?', 'What do you bring to school in the rainy season?'), back: q('Áo mưa hoặc ô.', 'A raincoat or an umbrella.') }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("s2-seasons", [
 {
  "at": "steps.why.blocks.0.items.0",
  "img": "spring-pink-blossom-tree",
  "h": 225,
  "alt": {
   "vi": "Một cây hoa đào nở hoa màu hồng dịu đứng trên bãi cỏ xanh dưới bầu trời xanh nhạt nắng xuân.",
   "en": "A single peach tree covered in soft pink spring blossoms on green grass under a pale blue sunny sky."
  }
 },
 {
  "at": "steps.why.blocks.0.items.1",
  "img": "summer-child-red-flamboyant",
  "h": 225,
  "alt": {
   "vi": "Một bạn nhỏ mặc áo thun vui vẻ đứng cạnh cây phượng xanh nở hoa đỏ rực dưới nắng mùa hạ.",
   "en": "A smiling young Vietnamese child in a t-shirt standing beside a green tree with red flowers under a bright summer sun."
  }
 },
 {
  "at": "steps.why.blocks.0.items.2",
  "img": "autumn-yellow-falling-leaves",
  "h": 225,
  "alt": {
   "vi": "Một cái cây lá vàng mùa thu đứng trên bãi cỏ, vài chiếc lá vàng đang nhẹ rơi theo gió.",
   "en": "A single tree with golden-yellow autumn leaves on a lawn as several yellow leaves drift down in a light breeze."
  }
 },
 {
  "at": "steps.why.blocks.0.items.3",
  "img": "winter-bare-tree-warm-coat",
  "h": 225,
  "alt": {
   "vi": "Một bạn nhỏ mặc áo khoác ấm đứng cạnh cái cây trụi lá dưới bầu trời mùa đông xám nhạt có gió lạnh.",
   "en": "A young Vietnamese child wearing a warm jacket standing beside a bare brown tree under a pale gray winter sky."
  }
 },
 {
  "at": "steps.why.blocks.1.items.0",
  "img": "rainy-season-coconut-raincoat",
  "h": 225,
  "alt": {
   "vi": "Một bạn nhỏ mặc áo mưa vàng đứng cạnh cây dừa xanh cao dưới cơn mưa rào và bầu trời mây xám.",
   "en": "A young Vietnamese child in a yellow raincoat standing beside a tall green coconut palm under falling rain and gray clouds."
  }
 },
 {
  "at": "steps.why.blocks.1.items.1",
  "img": "dry-season-coconut-sun",
  "h": 225,
  "alt": {
   "vi": "Một bạn nhỏ mặc áo thun đứng cạnh cây dừa xanh trên nền đất khô dưới ánh nắng chói chang mùa khô.",
   "en": "A young Vietnamese child in a t-shirt standing beside a tall green coconut palm on dry ground under bright hot sunshine."
  }
 },
 {
  "at": "steps.practice.questions.p-thin.figure",
  "img": "thin-shirt-cold-window",
  "h": 225,
  "alt": {
   "vi": "Một chiếc áo thun mỏng màu xanh đặt trên ghế gỗ cạnh cửa sổ nhìn ra cành cây lay trong gió lạnh.",
   "en": "A thin light blue t-shirt resting on a wooden chair beside a closed window showing bare branches in a chilly wind."
  }
 },
 {
  "at": "steps.practice.questions.p-summer.figure",
  "img": "sunny-red-flamboyant-tree",
  "h": 225,
  "alt": {
   "vi": "Một cây xanh tán rộng nở hoa đỏ rực đứng dưới ánh nắng chói chang của bầu trời mùa hạ.",
   "en": "A single leafy green tree blooming with bright red flowers under a bright golden sun and a clear summer sky."
  }
 },
 {
  "at": "steps.apply.questions.a-rain.figure",
  "img": "child-doorway-gray-clouds",
  "h": 225,
  "alt": {
   "vi": "Một bạn nhỏ đeo cặp sách đứng trước cửa nhà nhìn ra bầu trời đầy mây xám sắp mưa.",
   "en": "A young Vietnamese child wearing a school backpack standing at an open doorway looking out at heavy gray clouds."
  }
 },
 {
  "at": "steps.apply.questions.a-winter.figure",
  "img": "closed-wardrobe-winter-window",
  "h": 225,
  "alt": {
   "vi": "Một chiếc tủ quần áo bằng gỗ đóng kín đứng cạnh cửa sổ nhìn ra cành cây mùa đông trong gió lạnh.",
   "en": "A closed brown wooden wardrobe beside a window looking out at bare winter tree branches under a cold gray sky."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
