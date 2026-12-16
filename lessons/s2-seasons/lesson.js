/* [Claude] s2-seasons · Các mùa trong năm (grade 2, Tự nhiên và Xã hội). docs/LOP1-LOP2.md (grades 1–2 rules).
 * Topic from the TN&XH 2 programme (GDPT 2018), "Trái Đất và bầu trời". CHỜ ĐỐI CHIẾU SGK: it is NOT confirmed that the
 * Kết nối tri thức grade-2 book has this exact lesson; lesson name, number and wording have not been checked.
 * Wording from the Gemini draft (Gemini sua tieng Viet/tnxh-lop1-2/gemini-3-bai.md, s2-seasons), adapted to the schema.
 * Idea of the topic also in CK-12 1st Grade for Utah SEEd, 1.1.2 Time of Year (ideas only, nothing copied).
 * Facts kept simple and safe: Northern Viet Nam has four seasons (xuân, hạ, thu, đông); Southern Viet Nam has two (mùa mưa,
 * mùa khô). Winter in the North is cold and "hầu như không có tuyết" (snow only rarely, on high mountains such as Sa Pa).
 * No months are given for any season. The map is a schematic outline; only the far North and the far South are tinted,
 * the middle is left grey on purpose (its climate is not part of this lesson).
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

  var figSouthQ = card(vnMap(60, 10, 13.5, 'south') + T(280, 140, '?', '?', { size: 64, weight: 800, fill: GREY }), 220);
  var figNorthQ = card(vnMap(60, 10, 13.5, 'north') + T(280, 140, '?', '?', { size: 64, weight: 800, fill: GREY }), 220);

  var figSummary = (function () {
    var rows = [
      [iconRow(NORTH4, 80, 0, 34, 0.5), 'Miền Bắc: 4 mùa', 'North: 4 seasons'],
      [iconRow(SOUTH2, 80, 0, 52, 0.7), 'Miền Nam: 2 mùa', 'South: 2 seasons'],
      [A.g(34, 0, 0.6, A.sun(0, 0, 14)) + A.rainCloud(82, -6, 0.45) + A.wind(128, 0, 0.55), 'Thời tiết đổi', 'Weather changes'],
      [A.garment('coat', 36, 0, 0.5) + A.garment('tshirt', 82, 0, 0.5) + A.garment('raincoat', 128, 4, 0.5), 'Mặc hợp mùa', 'Dress to fit']
    ];
    var o = '<rect x="50" y="14" width="300" height="70" rx="16" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>' + label(200, 46, 'Các mùa trong năm', 'Seasons of the year', 28);
    rows.forEach(function (r, i) {
      var y = 100 + i * 96;
      o += '<rect x="10" y="' + y + '" width="380" height="84" rx="14" fill="#fff" stroke="#94a3b8" stroke-width="3"/>';
      o += '<g transform="translate(10 ' + (y + 42) + ')">' + r[0] + '</g>';
      o += label(160, y + 40, r[1], r[2], 26, INK, 'start');
    });
    return card(o, 490);
  })();

  var kpWeather = card(A.sun(80, 90, 34) + A.rainCloud(200, 70, 1) + A.wind(320, 90, 1.2), 180);
  var kpNorth = card(NORTH4.map(function (s, i) { return seasonTile(s, 16 + i * 94, 40, 86, 100); }).join(''), 180);
  var kpSouth = card(SOUTH2.map(function (s, i) { return seasonTile(s, 70 + i * 140, 30, 120, 120); }).join(''), 180);
  var kpDress = card(A.garment('coat', 80, 92, 1.3) + A.garment('tshirt', 200, 92, 1.3) + A.garment('raincoat', 320, 100, 1.3), 180);

  var figFourQ = (function () {
    var o = '', cx = 200, cy = 110, r = 90, fills = ['#fce7f3', '#fef9c3', '#ffedd5', '#e0f2fe'];
    for (var i = 0; i < 4; i++) {
      var a0 = -Math.PI / 2 + i * Math.PI / 2, a1 = a0 + Math.PI / 2;
      o += '<path d="M' + cx + ',' + cy + ' L' + (cx + r * Math.cos(a0)).toFixed(1) + ',' + (cy + r * Math.sin(a0)).toFixed(1) + ' A' + r + ',' + r + ' 0 0,1 ' + (cx + r * Math.cos(a1)).toFixed(1) + ',' + (cy + r * Math.sin(a1)).toFixed(1) + ' Z" fill="' + fills[i] + '" stroke="#64748b" stroke-width="3"/>';
      var am = a0 + Math.PI / 4;
      o += T((cx + r * 0.55 * Math.cos(am)).toFixed(1), (cy + r * 0.55 * Math.sin(am) + 12).toFixed(1), '?', '?', { size: 36, weight: 800, fill: GREY });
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

  var lesson = {
    id: 's2-seasons',
    version: 2,
    minutes: 15,
    summary: q('Vì sao bạn ở miền Bắc mặc áo ấm, bạn ở miền Nam lại mặc áo mưa?', 'Why does a child in the North wear a warm coat while a child in the South wears a raincoat?'),
    terms: [
      { vi: 'mùa xuân', en: 'spring', note: q('Trời ấm dần, cây ra lộc, hoa nở.', 'It gets warmer; buds and flowers come out.') },
      { vi: 'mùa hạ', en: 'summer', note: q('Mùa nắng nhiều, trời nóng nhất năm.', 'The sunny, hottest season of the year.') },
      { vi: 'mùa thu', en: 'autumn', note: q('Trời mát, lá vàng rơi.', 'Cool weather; yellow leaves fall.') },
      { vi: 'mùa đông', en: 'winter', note: q('Trời lạnh, có gió rét.', 'Cold, with chilly winds.') },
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
        reveal: q('Không giống nhau. Miền Bắc có bốn mùa: xuân, hạ, thu, đông. Miền Nam có hai mùa: mùa mưa và mùa khô.', 'Not the same. The North has four seasons: spring, summer, autumn, winter. The South has two: a rainy season and a dry season.')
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
            { text: q('Mùa xuân ấm dần, cây ra lộc, hoa nở.', 'Spring gets warmer; buds and flowers come out.'), svg: chainSpring, alt: q('Cây có hoa hồng, trời xanh nhạt, nắng dịu.', 'A tree with pink flowers, a pale blue sky, soft sun.') },
            { text: q('Mùa hạ trời nắng, nóng nhất năm.', 'Summer is sunny, the hottest season.'), svg: chainSummer, alt: q('Mặt Trời to, cây xanh có hoa đỏ, bạn nhỏ mặc áo thun.', 'A big sun, a green tree with red flowers, a child in a T-shirt.') },
            { text: q('Mùa thu trời mát, lá vàng rơi.', 'Autumn is cool; yellow leaves fall.'), svg: chainAutumn, alt: q('Cây lá vàng, lá rơi trong gió.', 'A tree with yellow leaves, leaves falling.') },
            { text: q('Mùa đông trời lạnh, có gió rét.', 'Winter is cold, with chilly winds.'), svg: chainWinter, alt: q('Cây trụi lá, trời xám, gió thổi, bạn nhỏ mặc áo khoác ấm.', 'A bare tree, a grey sky, wind, a child in a warm coat.') }
          ] },
          { type: 'chain', title: q('Miền Nam có hai mùa', 'The South has two seasons'), items: [
            { text: q('Mùa mưa: trời mưa nhiều.', 'Rainy season: lots of rain.'), svg: chainRainy, alt: q('Mây xám, mưa rơi, cây dừa, bạn nhỏ mặc áo mưa.', 'Grey clouds, rain, a coconut palm, a child in a raincoat.') },
            { text: q('Mùa khô: ít mưa, nắng nhiều.', 'Dry season: little rain, lots of sun.'), svg: chainDry, alt: q('Nắng to, đất khô, cây dừa, bạn nhỏ mặc áo thun.', 'Strong sun, dry ground, a coconut palm, a child in a T-shirt.') }
          ] },
          { type: 'check', question: {
            id: 'w-south', type: 'mcq', prompt: q('Miền Nam Việt Nam có những mùa nào?', 'Which seasons does Southern Viet Nam have?'),
            figure: { svg: figSouthQ, alt: q('Bản đồ Việt Nam, phần miền Nam tô cam, bên cạnh có dấu hỏi.', 'A map of Viet Nam with the South in orange and a question mark.') },
            options: [
              { text: q('Bốn mùa xuân, hạ, thu, đông', 'Spring, summer, autumn, winter'), svg: picNorth4, alt: q('Bốn hình: hoa, Mặt Trời, lá vàng, mũ len.', 'Four pictures: a flower, the Sun, a yellow leaf, a wool hat.'), feedback: q('Bốn mùa xuân, hạ, thu, đông là ở miền Bắc. Miền Nam có mùa mưa và mùa khô.', 'Those four seasons are in the North. The South has a rainy and a dry season.') },
              { text: q('Mùa mưa và mùa khô', 'Rainy and dry seasons'), svg: picSouth2, alt: q('Đám mây mưa và Mặt Trời.', 'A rain cloud and the Sun.'), correct: true, feedback: q('Đúng rồi. Miền Nam có mùa mưa và mùa khô.', 'Yes. The South has a rainy season and a dry season.') },
              { text: q('Chỉ có mùa nóng', 'Only a hot season'), svg: picOneSun, alt: q('Chỉ một Mặt Trời.', 'Just one Sun.'), feedback: q('Miền Nam ấm quanh năm, nhưng có hai mùa rõ: mùa mưa và mùa khô.', 'The South is warm all year, but it has two clear seasons: rainy and dry.') }
            ],
            explain: q('Miền Nam có hai mùa: mùa mưa và mùa khô.', 'The South has two seasons: a rainy season and a dry season.')
          } },
          { type: 'callout', kind: 'myth', text: q('Có bạn nghĩ mùa đông ở đâu cũng có tuyết. Mùa đông miền Bắc lạnh, nhưng hầu như không có tuyết.', 'Some think winter brings snow everywhere. Winter in the North is cold, but it almost never snows.') },
          { type: 'chain', title: q('Mặc theo thời tiết', 'Dress for the weather'), items: [
            { text: q('Trời lạnh: mặc áo khoác ấm.', 'Cold: wear a warm coat.'), svg: dressCold, alt: q('Gió lạnh, bạn nhỏ mặc áo khoác, đội mũ len.', 'Cold wind; a child in a coat and a wool hat.') },
            { text: q('Trời mưa: mặc áo mưa.', 'Rain: wear a raincoat.'), svg: dressRain, alt: q('Mây mưa, bạn nhỏ mặc áo mưa.', 'Rain clouds; a child in a raincoat.') },
            { text: q('Trời nóng: mặc áo thun mát.', 'Hot: wear a cool T-shirt.'), svg: dressHot, alt: q('Mặt Trời to, bạn nhỏ mặc áo thun.', 'A big sun; a child in a T-shirt.') }
          ] },
          { type: 'check', question: {
            id: 'w-winter', type: 'mcq', prompt: q('Mùa đông ở miền Bắc, trời thế nào?', 'What is winter like in the North?'),
            figure: { svg: figNorthQ, alt: q('Bản đồ Việt Nam, phần miền Bắc tô xanh, bên cạnh có dấu hỏi.', 'A map of Viet Nam with the North in blue and a question mark.') },
            options: [
              { text: q('Lạnh, có gió rét', 'Cold and windy'), svg: picColdWind, alt: q('Cây trụi lá và gió thổi.', 'A bare tree and wind.'), correct: true, feedback: q('Đúng rồi. Mùa đông miền Bắc lạnh, có gió rét.', 'Yes. Winter in the North is cold and windy.') },
              { text: q('Tuyết phủ trắng khắp nơi', 'Snow everywhere'), svg: picSnowAll, alt: q('Mặt đất trắng và nhiều bông tuyết.', 'White ground and many snowflakes.'), feedback: q('Mùa đông miền Bắc lạnh, nhưng hầu như không có tuyết. Chỉ thỉnh thoảng có tuyết trên núi cao như Sa Pa.', 'Winter in the North is cold, but it almost never snows. Snow falls only now and then on high mountains like Sa Pa.') },
              { text: q('Nắng nóng như mùa hạ', 'Hot like summer'), svg: picOneSun, alt: q('Một Mặt Trời to.', 'A big Sun.'), feedback: q('Nắng nóng nhất là mùa hạ. Mùa đông thì trời lạnh.', 'Summer is the hottest season. Winter is cold.') }
            ],
            explain: q('Mùa đông miền Bắc lạnh, có gió rét, hầu như không có tuyết.', 'Winter in the North is cold and windy, and it almost never snows.')
          } }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Ý giữa: Các mùa trong năm. Bốn ô: miền Bắc bốn mùa, miền Nam hai mùa, thời tiết đổi theo mùa, mặc áo hợp mùa.', 'Middle: seasons of the year. Four boxes: the North has four seasons, the South two, weather changes, dress to fit the season.') },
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
            prompt: q('Bốn mùa ở miền Bắc gồm những mùa nào?', 'What are the four seasons in the North?'),
            figure: { svg: figFourQ, alt: q('Vòng tròn chia bốn phần, mỗi phần có dấu hỏi.', 'A circle in four parts, each with a question mark.') },
            options: [
              { text: q('Mưa, nắng, gió, bão', 'Rain, sun, wind, storm'), svg: picWeather4, alt: q('Mây mưa, Mặt Trời, gió và cơn bão xoáy.', 'A rain cloud, the Sun, wind and a swirling storm.'), feedback: q('Mưa, nắng, gió, bão là thời tiết. Bốn mùa là xuân, hạ, thu, đông.', 'Rain, sun and wind are weather. The four seasons are spring, summer, autumn, winter.') },
              { text: q('Chỉ mùa mưa, mùa khô', 'Only rainy and dry'), svg: picSouth2, alt: q('Đám mây mưa và Mặt Trời.', 'A rain cloud and the Sun.'), feedback: q('Mùa mưa và mùa khô là hai mùa ở miền Nam. Miền Bắc có bốn mùa.', 'Rainy and dry are the two seasons of the South. The North has four.') },
              { text: q('Xuân, hạ, thu, đông', 'Spring, summer, autumn, winter'), svg: picNorth4, alt: q('Bốn hình: hoa, Mặt Trời, lá vàng, mũ len.', 'Four pictures: a flower, the Sun, a yellow leaf, a wool hat.'), correct: true, feedback: q('Đúng rồi. Miền Bắc có bốn mùa: xuân, hạ, thu, đông.', 'Yes. The North has spring, summer, autumn and winter.') }
            ],
            explain: q('Miền Bắc có bốn mùa là xuân, hạ, thu và đông.', 'Northern Viet Nam has four seasons: spring, summer, autumn and winter.') },
          { id: 'p-snow', type: 'mcq', kind: 'find-error',
            prompt: q('Bạn Minh nói mùa đông ở đâu cũng có tuyết. Đúng không?', 'Minh says winter brings snow everywhere. Is that right?'),
            figure: { svg: figMinh, alt: q('Bạn Minh và bóng nói có bông tuyết.', 'Minh with a speech bubble showing snowflakes.') },
            options: [
              { text: q('Minh nói đúng', 'Minh is right'), svg: pic(A.child(50, 112, 0.6, 'tshirt', 'ok') + mark(112, 60, 26, 'tick')), alt: q('Bạn Minh và dấu tích màu xám.', 'Minh and a grey tick.'), feedback: q('Mùa đông miền Bắc lạnh nhưng hầu như không có tuyết. Chỉ thỉnh thoảng có tuyết trên núi cao như Sa Pa.', 'Winter in the North is cold but it almost never snows. Snow falls only now and then on high mountains like Sa Pa.') },
              { text: q('Minh nói sai', 'Minh is wrong'), svg: pic(A.child(50, 112, 0.6, 'tshirt', 'ok') + mark(112, 60, 24, 'cross')), alt: q('Bạn Minh và dấu chéo màu xám.', 'Minh and a grey cross.'), correct: true, feedback: q('Đúng rồi. Mùa đông trời lạnh, nhưng không phải nơi nào cũng có tuyết.', 'Yes. Winter is cold, but it does not snow everywhere.') }
            ],
            explain: q('Mùa đông trời lạnh, nhưng không phải nơi nào cũng có tuyết rơi.', 'Winter is cold, but it does not snow everywhere.') },
          { id: 'p-thin', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu trời mùa đông lạnh mà con mặc áo mỏng thì sao?', 'If you wear thin clothes in cold winter, what happens?'),
            figure: { svg: figThinShirt, alt: q('Ngoài cửa sổ gió lạnh, chiếc áo thun mỏng để trên ghế.', 'Cold wind outside the window; a thin T-shirt on a chair.') },
            options: [
              { text: q('Trời tự ấm lên', 'The weather turns warm'), svg: pic('<rect x="66" y="14" width="20" height="78" rx="10" fill="#fff" stroke="#475569" stroke-width="3"/><rect x="71" y="24" width="10" height="68" rx="5" fill="#ef4444"/><circle cx="76" cy="96" r="14" fill="#ef4444" stroke="#475569" stroke-width="3"/>' + A.sun(124, 40, 12)), alt: q('Nhiệt kế lên cao và Mặt Trời.', 'A thermometer going up and the Sun.'), feedback: q('Trời vẫn lạnh. Con phải chọn quần áo hợp thời tiết.', 'The air stays cold. You need clothes that fit the weather.') },
              { text: q('Con dễ bị cảm lạnh', 'You may catch a cold'), svg: picKid(A.wind(118, 52, 0.7) + '<path d="M18,40 q-6,8 0,16 M70,40 q6,8 0,16" stroke="#38bdf8" stroke-width="3" fill="none" stroke-linecap="round"/>'), alt: q('Bạn nhỏ mặc áo mỏng, run vì gió lạnh.', 'A child in thin clothes shivering in the cold wind.'), correct: true, feedback: q('Đúng rồi. Áo mỏng không giữ ấm, con dễ bị lạnh và cảm lạnh.', 'Yes. Thin clothes do not keep you warm, so you may get cold and catch a cold.') },
              { text: q('Cơ thể luôn ấm áp', 'You stay warm'), svg: pic(A.child(52, 112, 0.6, 'tshirt', 'happy') + A.sun(118, 44, 14)), alt: q('Bạn nhỏ mặc áo mỏng, cười vui.', 'A smiling child in thin clothes.'), feedback: q('Áo mỏng không giữ ấm được khi trời lạnh. Con cần mặc áo ấm.', 'Thin clothes cannot keep you warm in cold weather. You need warm clothes.') }
            ],
            explain: q('Trời lạnh, mặc ấm giúp con giữ ấm cơ thể.', 'In cold weather, warm clothes keep your body warm.') },
          { id: 'p-summer', type: 'mcq', kind: 'real-world',
            prompt: q('Mùa hạ trời nắng nóng. Việc nào hợp nhất?', 'Summer is hot and sunny. Which fits best?'),
            figure: { svg: figSummerDay, alt: q('Trời nắng to, cây xanh có hoa đỏ.', 'A strong sun and a green tree with red flowers.') },
            options: [
              { text: q('Mặc áo len chạy nắng', 'Wear wool in the sun'), svg: pic(A.child(56, 112, 0.6, 'coat', 'hot') + A.sun(122, 36, 14)), alt: q('Bạn nhỏ mặc áo dày dưới trời nắng.', 'A child in thick clothes under the sun.'), feedback: q('Trời nắng nóng mà mặc áo len sẽ rất bí và dễ mệt.', 'Thick wool in the hot sun makes you too hot and tired.') },
              { text: q('Đắp chăn dày ngoài sân', 'A thick blanket outside'), svg: pic('<path d="M24,110 Q20,50 56,40 Q92,50 88,110 Z" fill="#a78bfa" stroke="#5b21b6" stroke-width="3"/><circle cx="56" cy="36" r="14" fill="#fcd9b6" stroke="#9a3412" stroke-width="3"/>' + A.sun(124, 36, 14)), alt: q('Bạn nhỏ trùm chăn dày dưới trời nắng.', 'A child wrapped in a thick blanket under the sun.'), feedback: q('Đắp chăn dày chỉ hợp lúc trời lạnh, không hợp ngày hè nắng nóng.', 'Thick blankets are for cold days, not hot summer days.') },
              { text: q('Đi bơi cùng bố mẹ', 'Swim with parents'), svg: pic('<rect x="10" y="64" width="140" height="46" rx="10" fill="#7dd3fc" stroke="#0369a1" stroke-width="3"/><circle cx="50" cy="60" r="12" fill="#fcd9b6" stroke="#9a3412" stroke-width="3"/><circle cx="84" cy="62" r="9" fill="#fcd9b6" stroke="#9a3412" stroke-width="3"/><circle cx="114" cy="58" r="12" fill="#fcd9b6" stroke="#9a3412" stroke-width="3"/><path d="M20,80 q10,-6 20,0 t20,0 t20,0 t20,0 t20,0 t20,0" stroke="#fff" stroke-width="3" fill="none"/>' + A.g(136, 26, 0.6, A.sun(0, 0, 14))), alt: q('Ba người đang bơi trong hồ nước.', 'Three people swimming in a pool.'), correct: true, feedback: q('Đúng rồi. Trời nóng, đi bơi cùng bố mẹ thật mát.', 'Yes. On a hot day, swimming with your parents is nice and cool.') }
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
              { text: q('Áo mưa hoặc ô', 'A raincoat or an umbrella'), svg: pic(A.garment('raincoat', 50, 66, 0.8) + '<path d="M96,56 Q122,22 148,56 Z" fill="#2563eb" stroke="#1e3a8a" stroke-width="3"/><path d="M122,56 V96 q0,8 -8,8" stroke="#1e3a8a" stroke-width="4" fill="none" stroke-linecap="round"/>'), alt: q('Chiếc áo mưa và chiếc ô.', 'A raincoat and an umbrella.'), correct: true, feedback: q('Đúng rồi. Áo mưa hoặc ô giúp con không bị ướt.', 'Yes. A raincoat or an umbrella keeps you dry.') },
              { text: q('Khăn len thật dày', 'A thick wool scarf'), svg: pic('<ellipse cx="80" cy="40" rx="38" ry="16" fill="none" stroke="#7f1d1d" stroke-width="18"/><ellipse cx="80" cy="40" rx="38" ry="16" fill="none" stroke="#dc2626" stroke-width="12"/>' +
              '<path d="M92,50 L110,100 L94,104 L80,54 Z M74,52 L66,104 L50,100 L60,50 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="3" stroke-linejoin="round"/>' +
              '<path d="M55,84 L70,87 M86,86 L102,82" stroke="#fde68a" stroke-width="4"/><path d="M52,100 l-2,10 M58,102 l-2,10 M64,103 l-2,10 M96,104 l2,10 M102,103 l2,10 M108,101 l2,10" stroke="#7f1d1d" stroke-width="3" stroke-linecap="round"/>'), alt: q('Chiếc khăn len đỏ.', 'A red wool scarf.'), feedback: q('Khăn len dùng lúc trời lạnh. Mùa mưa con cần áo mưa để khỏi ướt.', 'A wool scarf is for cold days. In the rainy season you need a raincoat.') },
              { text: q('Chỉ cần kính râm', 'Just sunglasses'), svg: pic('<circle cx="56" cy="62" r="22" fill="#1e293b"/><circle cx="104" cy="62" r="22" fill="#1e293b"/><path d="M78,58 Q80,52 82,58 M34,56 L14,46 M126,56 L146,46" stroke="#1e293b" stroke-width="4" fill="none" stroke-linecap="round"/>'), alt: q('Chiếc kính râm.', 'A pair of sunglasses.'), feedback: q('Kính râm che nắng, không che được mưa. Con nhớ mang áo mưa hay ô.', 'Sunglasses block the sun, not the rain. Bring a raincoat or an umbrella.') }
            ],
            explain: q('Mang áo mưa hoặc ô giúp con không bị ướt khi trời mưa.', 'A raincoat or an umbrella keeps you dry when it rains.') },
          { id: 'a-winter', type: 'mcq', kind: 'real-world',
            prompt: q('Trời mùa đông lạnh, con mặc gì khi ra ngoài?', 'It is a cold winter day. What do you wear outside?'),
            figure: { svg: figWardrobe, alt: q('Ngoài cửa sổ gió lạnh, bên cạnh là tủ quần áo.', 'Cold wind outside the window, and a wardrobe.') },
            options: [
              { text: q('Áo ba lỗ, quần đùi', 'A vest and shorts'), svg: pic('<path d="M34,24 H44 Q56,46 68,24 H78 Q76,40 84,50 V96 H28 V50 Q36,40 34,24 Z" fill="#fb923c" stroke="#9a3412" stroke-width="3" stroke-linejoin="round"/><path d="M96,50 H144 V76 L128,100 L120,76 L112,100 L96,76 Z" fill="#2563eb" stroke="#1e3a8a" stroke-width="3" stroke-linejoin="round"/>'), alt: q('Áo ba lỗ và quần đùi.', 'A vest and shorts.'), feedback: q('Mặc phong phanh lúc trời lạnh, con dễ bị lạnh và cảm lạnh.', 'Thin clothes in cold air can make you cold and catch a cold.') },
              { text: q('Áo tắm đi biển', 'A swimsuit'), svg: pic('<path d="M56,20 L62,46 Q80,56 98,46 L104,20 L110,22 L106,60 Q110,90 100,104 L60,104 Q50,90 54,60 L50,22 Z" fill="#ec4899" stroke="#9d174d" stroke-width="3" stroke-linejoin="round"/>'), alt: q('Bộ đồ bơi.', 'A swimsuit.'), feedback: q('Áo tắm dùng khi đi bơi lúc trời nóng. Trời lạnh con cần áo khoác ấm.', 'A swimsuit is for swimming on hot days. Cold weather needs a warm coat.') },
              { text: q('Áo khoác ấm và mũ', 'A warm coat and a hat'), svg: pic(A.garment('coat', 52, 66, 0.82) + A.hat(124, 64, 0.8)), alt: q('Áo khoác ấm và mũ len.', 'A warm coat and a wool hat.'), correct: true, feedback: q('Đúng rồi. Áo khoác và mũ len giữ ấm cho con.', 'Yes. A coat and a wool hat keep you warm.') }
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
