/* [Gemini] s1-weather · Thời tiết hôm nay (grade 1, Tự nhiên và Xã hội).
 * CHỜ ĐỐI CHIẾU SGK: biên soạn theo Chương trình GDPT 2018 (mạch Trái Đất và bầu trời, TN&XH 1),
 * chưa đối chiếu tên bài, số bài và câu chữ cụ thể trong SGK Tự nhiên và Xã hội 1 (Kết nối tri thức với cuộc sống).
 * Toàn bộ lời song ngữ (VI–EN Anh–Anh) và hình vẽ SVG tự biên soạn mới 100%.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', SKIN = '#fcd9b6', LINE = '#9a3412', GREY = '#475569';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) {
    return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function g(x, y, s, inner) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' + inner + '</g>'; }

  /* ---------- drawing helpers ---------- */
  function sun(cx, cy, r) {
    var s = '';
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4;
      s += '<line x1="' + (cx + Math.cos(a) * (r + 4)).toFixed(1) + '" y1="' + (cy + Math.sin(a) * (r + 4)).toFixed(1) + '" x2="' + (cx + Math.cos(a) * (r + 11)).toFixed(1) + '" y2="' + (cy + Math.sin(a) * (r + 11)).toFixed(1) + '" stroke="#f59e0b" stroke-width="3.5" stroke-linecap="round"/>';
    }
    return s + '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fbbf24" stroke="#f59e0b" stroke-width="3"/>';
  }
  function cloud(cx, cy, s, fill) {
    var c = fill || '#ffffff', st = fill === '#64748b' ? '#475569' : '#94a3b8';
    return g(cx, cy, s, '<path d="M-34,12 H34 Q46,12 46,0 Q46,-10 32,-10 Q30,-26 12,-26 Q-2,-26 -10,-14 Q-24,-18 -32,-4 Q-44,-2 -44,6 Q-44,12 -34,12 Z" fill="' + c + '" stroke="' + st + '" stroke-width="3" stroke-linejoin="round"/>');
  }
  function wind(cx, cy, s) {
    return g(cx, cy, s, '<path d="M-32,-10 H20 Q30,-10 30,-18 Q30,-25 22,-25" fill="none" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M-24,6 H32 Q42,6 42,14 Q42,21 34,21" fill="none" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>' +
      '<ellipse cx="-2" cy="-22" rx="7" ry="4" fill="#22c55e" transform="rotate(-15 -2 -22)"/>');
  }
  function rain(cx, cy, s) {
    return g(cx, cy, s, cloud(0, -14, 0.85, '#64748b') +
      '<line x1="-18" y1="8" x2="-24" y2="26" stroke="#2563eb" stroke-width="4" stroke-linecap="round"/>' +
      '<line x1="0" y1="12" x2="-6" y2="30" stroke="#2563eb" stroke-width="4" stroke-linecap="round"/>' +
      '<line x1="18" y1="8" x2="12" y2="26" stroke="#2563eb" stroke-width="4" stroke-linecap="round"/>');
  }
  function lightning(x, y) {
    return '<polygon points="' + x + ',' + y + ' ' + (x - 10) + ',' + (y + 22) + ' ' + (x - 1) + ',' + (y + 22) + ' ' + (x - 8) + ',' + (y + 44) + ' ' + (x + 12) + ',' + (y + 16) + ' ' + (x + 2) + ',' + (y + 16) + '" fill="#facc15" stroke="#ca8a04" stroke-width="2" stroke-linejoin="round"/>';
  }
  function child(cx, cy, s, shirt) {
    return g(cx, cy, s,
      '<rect x="-12" y="34" width="9" height="22" rx="4" fill="#334155"/><rect x="3" y="34" width="9" height="22" rx="4" fill="#334155"/>' +
      '<rect x="-18" y="4" width="36" height="34" rx="9" fill="' + (shirt || '#3b82f6') + '" stroke="#1e3a8a" stroke-width="2.5"/>' +
      '<line x1="-18" y1="14" x2="-30" y2="28" stroke="' + SKIN + '" stroke-width="7" stroke-linecap="round"/>' +
      '<line x1="18" y1="14" x2="30" y2="28" stroke="' + SKIN + '" stroke-width="7" stroke-linecap="round"/>' +
      '<circle cx="0" cy="-16" r="19" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="2.5"/>' +
      '<path d="M-19,-20 Q-16,-38 0,-36 Q16,-38 19,-20 Q10,-28 0,-28 Q-10,-28 -19,-20 Z" fill="#1e293b"/>' +
      '<circle cx="-6" cy="-17" r="2.8" fill="' + INK + '"/><circle cx="6" cy="-17" r="2.8" fill="' + INK + '"/>' +
      '<path d="M-6,-8 Q0,-2 6,-8" stroke="' + LINE + '" stroke-width="2.5" fill="none" stroke-linecap="round"/>');
  }
  function tree(cx, cy, s, bent) {
    if (bent) {
      return g(cx, cy, s,
        '<path d="M0,40 Q8,10 18,-18" fill="none" stroke="#92400e" stroke-width="11" stroke-linecap="round"/>' +
        '<ellipse cx="26" cy="-32" rx="30" ry="24" fill="#22c55e" stroke="#15803d" stroke-width="3"/>' +
        '<ellipse cx="56" cy="-40" rx="6" ry="3.5" fill="#16a34a" transform="rotate(-16 56 -40)"/>');
    }
    return g(cx, cy, s,
      '<rect x="-6" y="-16" width="12" height="56" rx="3" fill="#92400e"/>' +
      '<circle cx="0" cy="-34" r="28" fill="#22c55e" stroke="#15803d" stroke-width="3"/>');
  }
  function house(cx, cy, s) {
    return g(cx, cy, s,
      '<rect x="-32" y="-12" width="64" height="52" fill="#fef3c7" stroke="#92400e" stroke-width="3"/>' +
      '<polygon points="-40,-10 0,-42 40,-10" fill="#dc2626" stroke="#991b1b" stroke-width="3" stroke-linejoin="round"/>' +
      '<rect x="-12" y="8" width="24" height="32" rx="3" fill="#92400e"/>' +
      '<circle cx="6" cy="24" r="2.5" fill="#fde047"/>');
  }
  function sunHat(cx, cy, s) {
    return g(cx, cy, s,
      '<ellipse cx="0" cy="14" rx="46" ry="14" fill="#fde047" stroke="#a16207" stroke-width="3"/>' +
      '<path d="M-26,12 Q-26,-22 0,-22 Q26,-22 26,12 Z" fill="#fef08a" stroke="#a16207" stroke-width="3"/>' +
      '<path d="M-24,6 Q0,13 24,6" stroke="#ea580c" stroke-width="4" fill="none"/>');
  }
  function thickCoat(cx, cy, s) {
    return g(cx, cy, s,
      '<path d="M-18,-26 H18 L38,-12 L44,24 L30,26 L24,0 L24,34 H-24 V0 L-30,26 L-44,24 L-38,-12 Z" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="3" stroke-linejoin="round"/>' +
      '<line x1="0" y1="-26" x2="0" y2="34" stroke="#93c5fd" stroke-width="3"/>');
  }
  function umbrella(cx, cy, s) {
    return g(cx, cy, s,
      '<path d="M-40,4 Q0,-38 40,4 Z" fill="#2563eb" stroke="#1e3a8a" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M0,4 V34 Q0,42 -10,42" fill="none" stroke="#1e3a8a" stroke-width="4" stroke-linecap="round"/>');
  }
  function bottle(cx, cy, s) {
    return g(cx, cy, s,
      '<rect x="-14" y="-20" width="28" height="48" rx="7" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/>' +
      '<rect x="-12" y="-2" width="24" height="28" rx="4" fill="#7dd3fc"/>' +
      '<rect x="-8" y="-30" width="16" height="10" rx="3" fill="#0284c7"/>');
  }
  function mark(kind) {
    var c = '<circle cx="80" cy="60" r="38" fill="#fff" stroke="#94a3b8" stroke-width="4"/>';
    if (kind === 'x') return pic(c + '<path d="M62,42 L98,78 M98,42 L62,78" stroke="' + GREY + '" stroke-width="8" stroke-linecap="round"/>');
    return pic(c + '<path d="M58,62 L74,78 L102,44" fill="none" stroke="' + GREY + '" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>');
  }

  /* ---------- Lesson figures ---------- */
  var figHook = card(
    '<rect x="16" y="16" width="368" height="188" rx="14" fill="#bae6fd"/>' +
    '<rect x="16" y="154" width="368" height="50" fill="#86efac"/>' +
    sun(320, 60, 22) + child(124, 128, 0.9, '#22c55e') + thickCoat(244, 134, 0.78),
    220
  );

  var chainSun = card('<rect x="16" y="16" width="368" height="188" rx="14" fill="#bae6fd"/><rect x="16" y="156" width="368" height="48" fill="#86efac"/>' + sun(306, 68, 24) + tree(114, 134, 1.0, false), 220);
  var chainRain = card('<rect x="16" y="16" width="368" height="188" rx="14" fill="#cbd5e1"/><rect x="16" y="156" width="368" height="48" fill="#86efac"/>' + rain(140, 80, 1.15) + rain(272, 80, 1.15) + '<ellipse cx="204" cy="182" rx="46" ry="9" fill="#60a5fa"/>', 220);
  var chainCloud = card('<rect x="16" y="16" width="368" height="188" rx="14" fill="#e2e8f0"/><rect x="16" y="156" width="368" height="48" fill="#86efac"/>' + cloud(120, 74, 1.0, '#ffffff') + cloud(276, 86, 1.05, '#f1f5f9') + house(200, 146, 0.95), 220);
  var chainWind = card('<rect x="16" y="16" width="368" height="188" rx="14" fill="#dbeafe"/><rect x="16" y="156" width="368" height="48" fill="#86efac"/>' + wind(268, 78, 1.1) + tree(118, 134, 1.0, true), 220);

  var figWindCheck = card(
    '<rect x="16" y="16" width="368" height="188" rx="14" fill="#dbeafe"/>' +
    '<rect x="16" y="156" width="368" height="48" fill="#86efac"/>' +
    tree(118, 134, 1.05, true) +
    '<line x1="236" y1="106" x2="236" y2="178" stroke="#78350f" stroke-width="5"/>' +
    '<polygon points="238,108 326,98 308,128 238,130" fill="#ef4444" stroke="#991b1b" stroke-width="2.5"/>',
    220
  );

  var chainChange = card(
    '<rect x="16" y="16" width="176" height="188" rx="12" fill="#bae6fd"/><rect x="16" y="158" width="176" height="46" fill="#86efac"/>' + sun(104, 72, 20) +
    '<rect x="208" y="16" width="176" height="188" rx="12" fill="#cbd5e1"/><rect x="208" y="158" width="176" height="46" fill="#86efac"/>' + rain(296, 84, 0.95),
    220
  );
  var chainGear = card(sunHat(96, 114, 1.0) + umbrella(202, 108, 1.0) + thickCoat(312, 112, 0.9), 220);
  var chainForecast = card(
    '<rect x="120" y="28" width="248" height="148" rx="12" fill="#eff6ff" stroke="#334155" stroke-width="4"/>' +
    sun(194, 88, 18) + rain(302, 92, 0.8) +
    child(66, 138, 0.85, '#f97316'),
    220
  );

  var figCloudsCheck = card(
    '<rect x="16" y="16" width="368" height="188" rx="14" fill="#bae6fd"/>' +
    '<rect x="16" y="156" width="368" height="48" fill="#86efac"/>' +
    cloud(106, 68, 0.72, '#ffffff') + cloud(212, 54, 0.65, '#ffffff') + cloud(308, 72, 0.7, '#ffffff') +
    house(200, 148, 0.95),
    220
  );

  var figSummary = (function () {
    var boxes = [
      { x: 14, y: 14, draw: sun(102, 62, 18), vi: 'Trời nắng', en: 'Sunny' },
      { x: 210, y: 14, draw: rain(298, 66, 0.72), vi: 'Trời mưa', en: 'Rainy' },
      { x: 14, y: 196, draw: wind(102, 250, 0.82), vi: 'Có gió', en: 'Windy' },
      { x: 210, y: 196, draw: sunHat(266, 250, 0.58) + umbrella(338, 248, 0.62), vi: 'Chọn đồ', en: 'Gear up' }
    ];
    var s = '';
    boxes.forEach(function (b) {
      s += '<rect x="' + b.x + '" y="' + b.y + '" width="176" height="166" rx="14" fill="#fff" stroke="#cbd5e1" stroke-width="3"/>' + b.draw;
      s += T(b.x + 88, b.y + 114, b.vi, b.en, { size: 26, weight: 800, fill: INK });
    });
    return card(s, 376);
  })();

  var kpTypes = card(sun(80, 90, 22) + rain(200, 92, 0.9) + wind(316, 92, 0.9), 180);
  var kpChange = card('<rect x="20" y="20" width="168" height="140" rx="12" fill="#bae6fd"/>' + sun(104, 88, 22) + '<rect x="212" y="20" width="168" height="140" rx="12" fill="#cbd5e1"/>' + rain(296, 88, 0.85), 180);
  var kpWind = card(tree(128, 108, 0.9, true) + wind(284, 86, 1.0), 180);
  var kpGear = card(sunHat(96, 92, 0.9) + umbrella(202, 88, 0.9) + thickCoat(310, 90, 0.82), 180);


  var figForecastQ = card(
    '<rect x="168" y="26" width="210" height="150" rx="12" fill="#eff6ff" stroke="#334155" stroke-width="4"/>' +
    sun(240, 88, 18) + T(322, 104, '?', '?', { size: 48, weight: 800, fill: GREY }) +
    child(88, 134, 0.95, '#ec4899'),
    220
  );

  var figCloudyPlay = card(
    '<rect x="16" y="16" width="368" height="188" rx="14" fill="#e2e8f0"/>' +
    '<rect x="16" y="154" width="368" height="50" fill="#86efac"/>' +
    cloud(120, 56, 0.85, '#ffffff') + cloud(286, 62, 0.85, '#f1f5f9') +
    child(164, 130, 0.9, '#3b82f6') +
    '<circle cx="242" cy="164" r="18" fill="#fff" stroke="#1e293b" stroke-width="3"/><circle cx="242" cy="164" r="6" fill="#1e293b"/>',
    220
  );



  var figThunder = card(
    '<rect x="16" y="16" width="368" height="188" rx="14" fill="#94a3b8"/>' +
    '<rect x="16" y="156" width="368" height="48" fill="#86efac"/>' +
    cloud(196, 52, 1.0, '#475569') + lightning(200, 68) +
    child(92, 134, 0.85, '#f97316') + '<circle cx="146" cy="176" r="13" fill="#fff" stroke="#1e293b" stroke-width="3"/>' + house(306, 146, 0.95),
    220
  );

  function washing(x, y) {
    return '<line x1="' + x + '" y1="' + y + '" x2="' + (x + 150) + '" y2="' + y + '" stroke="#475569" stroke-width="3"/>' +
      '<line x1="' + x + '" y1="' + (y - 8) + '" x2="' + x + '" y2="' + (y + 84) + '" stroke="#78350f" stroke-width="5"/><line x1="' + (x + 150) + '" y1="' + (y - 8) + '" x2="' + (x + 150) + '" y2="' + (y + 84) + '" stroke="#78350f" stroke-width="5"/>' +
      shirt(x + 44, y + 24, 0.72, '#f472b6') + shirt(x + 104, y + 24, 0.72, '#60a5fa');
  }
  function shirt(cx, cy, s, fill) {
    return g(cx, cy, s, '<path d="M-14,-30 Q0,-20 14,-30 L38,-18 L30,2 L20,-4 V34 H-20 V-4 L-30,2 L-38,-18 Z" fill="' + fill + '" stroke="#1e293b" stroke-width="3" stroke-linejoin="round"/>');
  }
  function raincoat(cx, cy, s) {
    return g(cx, cy, s, '<path d="M-20,-20 Q-20,-44 0,-44 Q20,-44 20,-20 L38,-4 L44,24 L30,28 L26,10 L34,42 H-34 L-26,10 L-30,28 L-44,24 L-38,-4 Z" fill="#facc15" stroke="#a16207" stroke-width="3" stroke-linejoin="round"/>' +
      '<ellipse cx="0" cy="-24" rx="11" ry="12" fill="#fef9c3" stroke="#a16207" stroke-width="2.5"/><line x1="0" y1="-10" x2="0" y2="42" stroke="#a16207" stroke-width="2.5"/>');
  }
  function football(cx, cy, r) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fff" stroke="#1e293b" stroke-width="3"/><circle cx="' + cx + '" cy="' + cy + '" r="' + (r / 3).toFixed(1) + '" fill="#1e293b"/>';
  }
  var figWashing = card(
    '<rect x="16" y="16" width="368" height="188" rx="14" fill="#cbd5e1"/><rect x="16" y="156" width="368" height="48" fill="#86efac"/>' +
    cloud(110, 56, 0.9, '#64748b') + cloud(250, 54, 0.95, '#64748b') + washing(44, 100) + tree(300, 142, 0.85, true), 220);
  var figPlan = card(
    '<rect x="16" y="16" width="176" height="188" rx="12" fill="#bae6fd"/><rect x="208" y="16" width="176" height="188" rx="12" fill="#cbd5e1"/>' +
    sun(104, 72, 22) + rain(296, 72, 0.85) +
    T(104, 158, 'Sáng', 'Morning', { size: 26, weight: 800, fill: INK }) + T(296, 158, 'Chiều', 'Afternoon', { size: 26, weight: 800, fill: INK }), 220);
  var figHotYard = card(
    '<rect x="16" y="16" width="368" height="188" rx="14" fill="#bae6fd"/><rect x="16" y="156" width="368" height="48" fill="#fde68a"/>' +
    sun(204, 58, 24) + '<ellipse cx="92" cy="180" rx="56" ry="11" fill="#a3a35c"/>' + tree(92, 136, 1.1, false) + football(300, 172, 14), 220);

  var lesson = {
    id: 's1-weather',
    version: 1,
    minutes: 15,
    summary: q('Quan sát nắng, mưa, mây, gió và chọn đồ hợp thời tiết.', 'Observe sun, rain, clouds and wind, and choose gear to match.'),
    terms: [
      { vi: 'thời tiết', en: 'weather' },
      { vi: 'nắng', en: 'sunny' },
      { vi: 'mưa', en: 'rainy' },
      { vi: 'gió', en: 'wind' },
      { vi: 'mây', en: 'cloud' },
      { vi: 'dự báo', en: 'forecast' }
    ],
    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Quan sát các hiện tượng thời tiết cho học sinh lớp 1', 'Observing daily weather for Year 1'),
        url: searchUrl('thời tiết nắng mưa gió mây tự nhiên xã hội lớp 1') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Thời tiết hằng ngày bằng tiếng Anh cho bé', 'Daily weather types for kids'),
        url: searchUrl('weather for kids sunny rainy windy cloudy') }
    ],
    steps: {
      hook: {
        scenario: q('Bầu trời xanh có nắng sáng, nhưng mẹ vẫn đưa áo khoác.', 'The sky is blue and sunny, yet Mum hands over a jacket.'),
        figure: { svg: figHook, alt: q('Bầu trời xanh nắng sáng, bạn nhỏ đứng cạnh chiếc áo khoác ấm.', 'A bright blue sunny sky with a child next to a warm jacket.') },
        prompt: q('Trời có nắng thì có thể vẫn lạnh không?', 'Can a sunny day still be cold?'),
        options: [
          { text: q('Luôn rất nóng', 'Always hot'), svg: pic(sun(64, 58, 22) + '<path d="M114,48 Q124,68 114,78 Q104,68 114,48 Z" fill="#38bdf8" stroke="#0284c7" stroke-width="2.5"/>'), alt: q('Mặt Trời sáng kèm giọt mồ hôi nóng.', 'A bright sun with a sweat drop.') },
          { text: q('Vẫn có thể lạnh', 'Can be cold'), svg: pic(sun(54, 52, 18) + wind(112, 68, 0.72)), alt: q('Mặt Trời sáng kèm luồng gió mát lạnh.', 'A bright sun alongside chilly wind.') }
        ],
        answer: 1,
        reveal: q('Vẫn có thể lạnh. Trời nắng mùa đông hoặc vùng núi vẫn lạnh, con cần mặc ấm.', 'It can still be cold. Sunny winter days or mountain mornings feel chilly, so wear warm clothes.')
      },
      explore: {
        intro: q('Con nhìn qua cửa sổ xem thời tiết đổi và đoán trời sắp mưa.', 'Look out the window to watch weather change and predict rain.'),
        widget: 's1-weather/watch',
        tasks: [
          { id: 'match-day1', text: q('Gắn đúng thẻ cho cả ba buổi của Ngày 1.', 'Match the right card for all three parts of Day 1.'), auto: true },
          { id: 'switch-day', text: q('Chuyển sang Ngày 2 và gắn đúng một buổi.', 'Switch to Day 2 and match one part of the day.'), auto: true },
          { id: 'predict', text: q('Mở "Đoán trước", đoán rồi bấm Xem thử.', 'Open "Predict", guess and press Check.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Nhận biết thời tiết quanh con', 'Spotting weather around you'), items: [
            { text: q('Trời nắng sáng, sân khô ráo.', 'Sunny weather keeps the yard dry.'), svg: chainSun, alt: q('Trời xanh có Mặt Trời vàng sáng trên sân cây xanh.', 'A blue sky with a bright sun over a dry green yard.') },
            { text: q('Trời mưa có giọt nước rơi.', 'Rainy weather brings falling raindrops.'), svg: chainRain, alt: q('Mây xám, giọt mưa rơi và vũng nước trên sân.', 'Grey clouds, falling rain and a puddle on the grass.') },
            { text: q('Trời nhiều mây che khuất nắng.', 'Cloudy weather hides the bright sun.'), svg: chainCloud, alt: q('Nhiều đám mây trắng xám phủ trên mái nhà.', 'Clouds covering the sky above a house.') },
            { text: q('Không thấy gió, nhưng thấy lá lay.', 'We cannot see wind, but leaves shake.'), svg: chainWind, alt: q('Luồng gió thổi làm cành cây nghiêng và lá bay.', 'Blowing wind bending a tree and fluttering leaves.') }
          ] },
          { type: 'check', question: {
            id: 'w-wind', type: 'mcq',
            prompt: q('Nhìn cây và cờ ngoài sân. Trời lúc này thế nào?', 'Look at the tree and flag outside. How is the weather?'),
            figure: { svg: figWindCheck, alt: q('Cây xanh nghiêng cành, lá bay và lá cờ đỏ căng bay ngang.', 'A green tree leaning with fluttering leaves and a red flag flying straight out.') },
            options: [
              { text: q('Đang có gió', 'It is windy'), svg: pic(wind(80, 62, 1.05)), alt: q('Luồng gió thổi kèm chiếc lá bay.', 'Swirling wind lines with a flying leaf.'), correct: true, feedback: q('Đúng rồi. Gió không nhìn thấy, nhưng làm cành cây nghiêng và cờ bay.', 'Right. We cannot see wind, yet we see trees bend and flags fly.') },
              { text: q('Đang có mưa', 'It is rainy'), svg: pic(rain(80, 62, 0.95)), alt: q('Đám mây xám có giọt mưa rơi.', 'A grey cloud with falling raindrops.'), feedback: q('Con nhìn nền trời và sân xem có giọt mưa rơi hay chỉ thấy cờ và lá bay?', 'Check the sky and ground: do you see raindrops, or only a flying flag and leaves?') }
            ],
            explain: q('Ta nhận ra trời có gió nhờ nhìn cành cây lay và lá cờ bay.', 'We spot windy weather by watching branches bend and flags fly.')
          } },
          { type: 'chain', title: q('Thời tiết đổi mỗi ngày', 'Weather changes each day'), items: [
            { text: q('Thời tiết đổi trong một ngày.', 'Weather can change within one day.'), svg: chainChange, alt: q('Bên trái trời nắng sáng, bên phải trời đổ mưa.', 'Left shows sunny weather, right shows rain.') },
            { text: q('Chọn đồ hợp trời giữ sức khoẻ.', 'Choose clothes and gear to stay well.'), svg: chainGear, alt: q('Mũ rộng vành, chiếc ô và áo khoác ấm.', 'A sun hat, an umbrella and a warm coat.') },
            { text: q('Xem dự báo cùng người lớn.', 'Check the forecast with a grown-up.'), svg: chainForecast, alt: q('Bạn nhỏ xem màn hình dự báo thời tiết có nắng và mưa.', 'A child looking at a weather forecast screen.') }
          ] },
          { type: 'check', question: {
            id: 'w-clouds', type: 'mcq',
            prompt: q('Trời có vài đám mây trắng nhẹ. Có chắc mưa không?', 'The sky has light white clouds. Will it surely rain?'),
            figure: { svg: figCloudsCheck, alt: q('Bầu trời xanh có ba đám mây trắng nhẹ phía trên ngôi nhà khô ráo.', 'A blue sky with three light white clouds above a dry house.') },
            options: [
              { text: q('Chắc chắn mưa', 'Sure to rain'), svg: pic(rain(80, 62, 0.95)), alt: q('Đám mây xám đổ mưa xuống.', 'A dark cloud pouring rain.'), feedback: q('Con nhìn màu mây trên trời xem đó là mây trắng nhẹ hay mây đen dày?', 'Look at the clouds in the sky: are they light white or heavy dark clouds?') },
              { text: q('Chưa chắc mưa', 'May not rain'), svg: pic(cloud(80, 62, 0.9, '#ffffff')), alt: q('Đám mây trắng nhẹ trôi trên trời khô.', 'A light white cloud floating in a dry sky.'), correct: true, feedback: q('Đúng rồi. Trời có mây trắng nhẹ chưa chắc sẽ đổ mưa.', 'Right. Light white clouds in the sky do not mean it will rain.') }
            ],
            explain: q('Trời có mây chưa chắc sẽ mưa, nhất là khi mây mỏng và sáng.', 'Clouds do not always bring rain, especially when they are light and bright.')
          } },
          { type: 'callout', kind: 'myth', text: q('Có bạn nghĩ cứ có mây là sẽ mưa. Trời nhiều mây có khi chỉ râm mát, chưa chắc mưa.', 'Some think clouds always bring rain. A cloudy sky can just stay shady without raining.') },
          { type: 'callout', kind: 'warning', text: q('Khi có sấm sét, con vào ngay trong nhà và không đứng dưới gốc cây.', 'When there is thunder and lightning, go inside at once and stay away from trees.') }
        ]
      },
      summary: {
        links: [{ lesson: 's1-sky', note: { vi: 'Nhìn bầu trời mỗi ngày để nhận ra nắng, mây và gió.', en: 'Watch the sky each day to spot sun, clouds and wind.' } }],
        figure: { svg: figSummary, alt: q('Bốn ô thời tiết: trời nắng, trời mưa, có gió, và chọn đồ hợp thời tiết.', 'Four weather boxes: sunny, rainy, windy and choosing matching gear.') },
        keyPoints: [
          { text: q('Thời tiết có nhiều kiểu.', 'Weather has many types.'), svg: kpTypes, alt: q('Mặt Trời, mây mưa và luồng gió.', 'Sun, rain cloud and wind.') },
          { text: q('Thời tiết đổi trong ngày.', 'Weather changes in a day.'), svg: kpChange, alt: q('Một bên trời nắng, một bên trời mưa.', 'Sunny on one side, rainy on the other.') },
          { text: q('Gió làm lá cây lay.', 'Wind shakes tree leaves.'), svg: kpWind, alt: q('Cây nghiêng trong gió thổi.', 'A tree leaning in blowing wind.') },
          { text: q('Chọn đồ hợp thời tiết.', 'Pick gear for weather.'), svg: kpGear, alt: q('Mũ nắng, ô che mưa và áo khoác.', 'Sun hat, umbrella and warm coat.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p-change', kind: 'connect', type: 'mcq',
            prompt: q('Nhìn trời lúc này. Con giúp người lớn việc gì trước?', 'Look at the sky now. What do you help with first?'),
            figure: { svg: figWashing, alt: q('Mây đen kín trời, cây nghiêng vì gió, quần áo còn trên dây phơi.', 'Dark clouds fill the sky, a tree leans in the wind, and washing hangs on a line.') },
            options: [
              { text: q('Cất quần áo phơi', 'Bring washing in'), svg: pic(shirt(60, 74, 0.8, '#f472b6') + house(116, 66, 0.72)), alt: q('Chiếc áo ở cạnh ngôi nhà.', 'A shirt next to a house.'), correct: true, feedback: q('Đúng rồi. Mây đen, gió mạnh thì trời dễ sắp mưa.', 'Right. Dark clouds and strong wind often mean rain is near.') },
              { text: q('Phơi thêm quần áo', 'Hang more washing'), svg: pic('<line x1="14" y1="34" x2="146" y2="34" stroke="#475569" stroke-width="3"/>' + shirt(50, 60, 0.8, '#f472b6') + shirt(110, 60, 0.8, '#60a5fa')), alt: q('Hai chiếc áo trên dây phơi.', 'Two shirts on a washing line.'), feedback: q('Con nhìn màu mây. Lát nữa áo trên dây khô hay ướt?', 'Look at the clouds. Will the shirts get dry or wet soon?') }
            ],
            explain: q('Trời đổi từ nắng sang mưa rất nhanh. Thấy mây đen thì cất đồ phơi vào.', 'Sun can turn to rain quickly. When clouds go dark, bring the washing in.')
          },
          { id: 'p-forecast', type: 'mcq', kind: 'find-error',
            prompt: q('Na nói dự báo thời tiết luôn đúng hết. Đúng không?', 'Na says the weather forecast is always right. Do you agree?'),
            figure: { svg: figForecastQ, alt: q('Bạn Na nhìn bảng dự báo thời tiết có hình nắng và dấu hỏi.', 'Na looking at a forecast screen with a sun icon and a question mark.') },
            options: [
              { text: q('Na nói đúng', 'Na is right'), svg: mark('tick'), alt: q('Dấu tích màu xám trung tính.', 'A neutral grey tick.'), feedback: q('Dự báo là đoán trước thời tiết sắp tới. Thời tiết có khi nào đổi bất ngờ không?', 'A forecast predicts upcoming weather. Can the weather sometimes change unexpectedly?') },
              { text: q('Na chưa đúng', 'Na is wrong'), svg: mark('x'), alt: q('Dấu chéo màu xám trung tính.', 'A neutral grey cross.'), correct: true, feedback: q('Đúng rồi. Dự báo rất hữu ích nhưng chỉ là đoán trước, có khi trời đổi khác.', 'Right. Forecasts are helpful predictions, yet weather can still turn out differently.') }
            ],
            explain: q('Dự báo thời tiết giúp chuẩn bị trước, nhưng không phải lúc nào cũng đúng tuyệt đối.', 'Weather forecasts help us prepare, though they are not always completely right.') },
          {
            id: 'p-cloudy-water', kind: 'what-if', type: 'mcq',
            prompt: q('Trời râm mát, con chạy chơi toát mồ hôi. Con cần gì?', 'It is cool and cloudy. You run and sweat. What do you need?'),
            figure: { svg: figCloudyPlay, alt: q('Trời nhiều mây râm mát, bạn nhỏ đang chơi bóng trên bãi cỏ.', 'A cool cloudy sky while a child plays with a ball on the grass.') },
            options: [
              { text: q('Uống nước', 'Some water'), svg: pic(bottle(80, 62, 1.2)), alt: q('Một chai nước.', 'A bottle of water.'), correct: true, feedback: q('Đúng rồi. Trời không nắng, con toát mồ hôi thì vẫn cần uống nước.', 'Right. Even without sun, a sweaty body needs water.') },
              { text: q('Mặc áo dày', 'A big coat'), svg: pic(thickCoat(80, 60, 1.05)), alt: q('Chiếc áo khoác dày màu xanh.', 'A thick blue coat.'), feedback: q('Đang toát mồ hôi mà mặc thêm áo dày thì con thấy thế nào?', 'You are already sweating. How would a big coat feel?') }
            ],
            explain: q('Chạy chơi thì mất mồ hôi, trời râm hay nắng con cũng cần uống nước.', 'Running makes you sweat, so drink water on cloudy days as well as sunny ones.')
          },
          {
            id: 'p-plan', kind: 'explain', type: 'mcq',
            prompt: q('Đây là dự báo hôm nay. Con mang thêm gì đi học?', 'Here is today’s forecast. What extra thing do you take to school?'),
            figure: { svg: figPlan, alt: q('Bảng dự báo: buổi sáng có Mặt Trời, buổi chiều có mây và giọt mưa.', 'A forecast: sun in the morning, a cloud with raindrops in the afternoon.') },
            options: [
              { text: q('Áo khoác dày', 'A thick coat'), svg: pic(thickCoat(80, 60, 1.05)), alt: q('Chiếc áo khoác dày màu xanh.', 'A thick blue coat.'), feedback: q('Con xem ô buổi chiều có gì rơi xuống. Áo dày bị ướt thì sao?', 'What is falling in the afternoon box? What if a thick coat gets wet?') },
              { text: q('Chiếc áo mưa', 'A raincoat'), svg: pic(raincoat(80, 60, 1.05)), alt: q('Chiếc áo có mũ trùm màu vàng.', 'A yellow coat with a hood.'), correct: true, feedback: q('Đúng rồi. Sáng nắng nhưng chiều có thể mưa, nên con mang sẵn.', 'Right. It is sunny now but may rain later, so take it with you.') }
            ],
            explain: q('Xem dự báo cả ngày, không chỉ nhìn trời buổi sáng, để mang đồ cho đủ.', 'Check the forecast for the whole day, not just the morning sky.')
          }
        ]
      },
      apply: {
        intro: q('Chuẩn bị đồ và giữ an toàn theo thời tiết.', 'Prepare gear and stay safe for the weather.'),
        questions: [
          {
            id: 'a-shade', kind: 'real-world', type: 'mcq',
            prompt: q('Trưa nắng gắt, con ngồi nghỉ ở chỗ nào?', 'The noon sun is strong. Where do you sit and rest?'),
            figure: { svg: figHotYard, alt: q('Sân nắng chói, một bên có cây to toả bóng, một bên có quả bóng.', 'A sunny yard with a big shady tree on one side and a ball on the other.') },
            options: [
              { text: q('Dưới bóng cây', 'Under a tree'), svg: pic('<ellipse cx="76" cy="104" rx="52" ry="9" fill="#94a3b8"/>' + tree(76, 70, 0.8, false) + child(116, 78, 0.45, '#22c55e')), alt: q('Bạn nhỏ ở cạnh cây to.', 'A child by a big tree.'), correct: true, feedback: q('Đúng rồi. Bóng cây che nắng nên mát hơn. Có sấm sét thì đừng đứng đó.', 'Right. The tree gives cool shade. But never stay there in a thunderstorm.') },
              { text: q('Giữa sân nắng', 'In full sun'), svg: pic(sun(112, 34, 14) + child(62, 74, 0.6, '#22c55e')), alt: q('Bạn nhỏ ở giữa sân, Mặt Trời phía trên.', 'A child in the open with the sun above.'), feedback: q('Con nghĩ xem ngồi ở đó một lúc, đầu con nóng hay mát?', 'After a while there, would your head feel hot or cool?') }
            ],
            explain: q('Nắng gắt làm con nóng và mệt. Con tìm bóng mát, đội mũ và uống nước.', 'Strong sun makes you hot and tired. Find shade, wear a hat and drink water.')
          },
          {
            id: 'a-thunder', kind: 'real-world', type: 'mcq',
            prompt: q('Đang đá bóng thì nghe sấm, trời chưa mưa. Con làm gì?', 'You hear thunder while playing football. No rain yet. What do you do?'),
            figure: { svg: figThunder, alt: q('Mây đen có tia sét, bạn nhỏ và quả bóng ở ngoài sân, bên phải có ngôi nhà.', 'Dark clouds with lightning, a child with a ball outside, and a house on the right.') },
            options: [
              { text: q('Chơi tiếp', 'Keep playing'), svg: pic(child(66, 66, 0.72, '#f97316') + football(116, 94, 12)), alt: q('Bạn nhỏ và quả bóng.', 'A child and a ball.'), feedback: q('Chưa mưa, nhưng con vừa nghe tiếng gì? Tiếng đó báo điều gì?', 'No rain yet, but what did you just hear? What does it warn of?') },
              { text: q('Vào nhà ngay', 'Go indoors now'), svg: pic(house(92, 66, 0.85) + child(40, 76, 0.52, '#f97316')), alt: q('Bạn nhỏ và ngôi nhà.', 'A child and a house.'), correct: true, feedback: q('Đúng rồi. Nghe sấm là vào nhà ngay, không đợi tới lúc mưa.', 'Right. When you hear thunder, go in. Do not wait for the rain.') }
            ],
            explain: q('Nghe được tiếng sấm thì sét có thể ở gần, dù trời chưa mưa.', 'If you can hear thunder, lightning may be close, even with no rain.')
          }
        ],
        mission: q('Sáng mai con nhìn ra cửa sổ xem trời nắng, mưa hay có gió rồi chọn đồ cùng bố mẹ nhé.', 'Tomorrow morning, look out the window for sun, rain or wind and choose your gear with parents.')
      },
      review: {
        cards: [
          { id: 'c-wind', front: q('Làm sao nhận ra trời đang có gió?', 'How can you tell it is windy?'), back: q('Nhìn lá cây lay và lá cờ bay.', 'Leaves shake and flags fly.'), figure: { svg: kpWind, alt: q('Cây nghiêng trong gió thổi.', 'A tree leaning in the wind.') } },
          { id: 'c-change', front: q('Thời tiết trong một ngày có đổi không?', 'Can weather change during one day?'), back: q('Có, sáng trưa chiều có thể khác nhau.', 'Yes, morning, noon and afternoon can differ.'), figure: { svg: kpChange, alt: q('Bên trái trời nắng, bên phải trời mưa.', 'Sunny on the left, rainy on the right.') } },
          { id: 'c-cloud', front: q('Cứ có mây là có mưa không?', 'Do clouds always bring rain?'), back: q('Không, trời nhiều mây chưa chắc mưa.', 'No, cloudy skies may not rain.') },
          { id: 'c-forecast', front: q('Trước khi đi xa con nên làm gì?', 'What should you check before a trip?'), back: q('Xem dự báo thời tiết cùng người lớn.', 'Check the weather forecast with a grown-up.') },
          { id: 'c-thunder', front: q('Nghe thấy sấm sét thì con làm gì?', 'What do you do when thunder starts?'), back: q('Vào trong nhà, không đứng dưới cây.', 'Go inside and stay away from trees.') }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
