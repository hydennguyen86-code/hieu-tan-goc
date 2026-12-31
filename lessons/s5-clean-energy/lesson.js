/* CHỜ ĐỐI CHIẾU SGK
 * s5-clean-energy — Nắng, gió, nước chảy giúp ta làm gì? (Khoa học 5 · Năng lượng).
 * Nội dung và hình vẽ tự biên soạn mới 100% theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT).
 * Không sao chép SGK, không dùng lại hình hay câu hỏi bên ngoài.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', BLUE = '#0369a1', GREEN = '#15803d', AMBER = '#b45309', PURPLE = '#7c3aed', RED = '#dc2626';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  function sunIcon(cx, cy, r) {
    var s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#facc15" stroke="#ca8a04" stroke-width="2.5"/>';
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4;
      s += '<line x1="' + (+(cx + Math.cos(a) * (r + 4)).toFixed(1)) + '" y1="' + (+(cy + Math.sin(a) * (r + 4)).toFixed(1)) + '" x2="' + (+(cx + Math.cos(a) * (r + 10)).toFixed(1)) + '" y2="' + (+(cy + Math.sin(a) * (r + 10)).toFixed(1)) + '" stroke="#ca8a04" stroke-width="2.5" stroke-linecap="round"/>';
    }
    return s;
  }

  function solarPanelIcon(x, y, w, h) {
    return '<g class="obj-panel"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="2.5"/>' +
      '<line x1="' + (x + w / 2) + '" y1="' + y + '" x2="' + (x + w / 2) + '" y2="' + (y + h) + '" stroke="#93c5fd" stroke-width="2"/>' +
      '<line x1="' + x + '" y1="' + (y + h / 2) + '" x2="' + (x + w) + '" y2="' + (y + h / 2) + '" stroke="#93c5fd" stroke-width="2"/></g>';
  }

  function turbineIcon(cx, cy) {
    return '<g class="obj-turbine"><line x1="' + cx + '" y1="' + cy + '" x2="' + cx + '" y2="' + (cy + 50) + '" stroke="#475569" stroke-width="5"/>' +
      '<line x1="' + cx + '" y1="' + cy + '" x2="' + cx + '" y2="' + (cy - 28) + '" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>' +
      '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + 24) + '" y2="' + (cy + 14) + '" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>' +
      '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx - 24) + '" y2="' + (cy + 14) + '" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="5" fill="' + INK + '"/></g>';
  }

  function waterWheelIcon(cx, cy) {
    return '<g class="obj-wheel"><circle cx="' + cx + '" cy="' + cy + '" r="22" fill="none" stroke="#92400e" stroke-width="4"/>' +
      '<line x1="' + (cx - 22) + '" y1="' + cy + '" x2="' + (cx + 22) + '" y2="' + cy + '" stroke="#92400e" stroke-width="3"/>' +
      '<line x1="' + cx + '" y1="' + (cy - 22) + '" x2="' + cx + '" y2="' + (cy + 22) + '" stroke="#92400e" stroke-width="3"/>' +
      '<rect x="' + (cx - 44) + '" y="' + (cy + 18) + '" width="88" height="10" rx="5" fill="#38bdf8"/></g>';
  }

  function arrow(x1, y1, x2, y2, col) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + (x2 - 8) + '" y2="' + y2 + '" stroke="' + (col || BLUE) + '" stroke-width="3.5" stroke-linecap="round"/>' +
      '<polygon points="' + x2 + ',' + y2 + ' ' + (x2 - 11) + ',' + (y2 - 6) + ' ' + (x2 - 11) + ',' + (y2 + 6) + '" fill="' + (col || BLUE) + '"/>';
  }

  /* ---------- Hook: Hai mái nhà (Bình nước nóng vs Tấm pin) ---------- */
  var figHook = (function () {
    var s = sunIcon(200, 34, 16);
    // House A (left) — water heater tank
    s += '<polygon points="24,132 104,84 184,132" fill="#fed7aa" stroke="#9a3412" stroke-width="3"/>';
    s += '<rect x="34" y="132" width="140" height="68" fill="#ffffff" stroke="#9a3412" stroke-width="2.5"/>';
    s += '<rect class="obj-heater" x="72" y="72" width="64" height="22" rx="10" fill="#cbd5e1" stroke="#475569" stroke-width="2.5"/>';
    s += T(104, 163, 'Nước nóng', 'Hot water', { size: 23, weight: 800, fill: RED, enSize: 18 });
    s += T(104, 228, 'Nhà A', 'House A', { size: 23, weight: 800, fill: INK, enSize: 18 });

    // House B (right) — solar panel + bulb
    s += '<polygon points="216,132 296,84 376,132" fill="#bfdbfe" stroke="#1e3a8a" stroke-width="3"/>';
    s += '<rect x="226" y="132" width="140" height="68" fill="#ffffff" stroke="#1e3a8a" stroke-width="2.5"/>';
    s += solarPanelIcon(264, 72, 64, 24);
    s += T(296, 163, 'Đèn sáng', 'Lights on', { size: 23, weight: 800, fill: BLUE, enSize: 18 });
    s += T(296, 228, 'Nhà B', 'House B', { size: 23, weight: 800, fill: INK, enSize: 18 });
    return card(s, 272);
  })();

  /* ---------- Chain (4 items) ---------- */
  var picDirect = (function () {
    var s = sunIcon(74, 52, 16) + '<rect x="34" y="106" width="80" height="24" rx="6" fill="#fde047" stroke="#ca8a04" stroke-width="2.5"/>';
    s += T(74, 166, 'Phơi thóc', 'Dry rice', { size: 23, weight: 700, fill: AMBER, enSize: 18 });
    // Sailboat
    s += '<polygon points="200,38 200,104 236,104" fill="#ffffff" stroke="#0284c7" stroke-width="2.5"/>';
    s += '<polygon points="168,108 238,108 226,128 180,128" fill="#92400e"/>';
    s += T(202, 166, 'Buồm', 'Sailboat', { size: 23, weight: 700, fill: BLUE, enSize: 18 });
    // Watermill
    s += waterWheelIcon(326, 86);
    s += T(326, 166, 'Cối nước', 'Watermill', { size: 23, weight: 700, fill: GREEN, enSize: 18 });
    return card(s, 206);
  })();

  var picElectric = (function () {
    var s = sunIcon(56, 72, 18) + arrow(90, 72, 126, 72, AMBER);
    s += solarPanelIcon(132, 48, 68, 48) + arrow(206, 72, 242, 72, BLUE);
    s += '<circle cx="288" cy="72" r="24" fill="#fef08a" stroke="#ca8a04" stroke-width="3"/>';
    s += '<polyline points="291,58 281,73 290,73 285,86" fill="none" stroke="' + AMBER + '" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>';
    s += T(200, 148, 'Nắng → tấm pin → điện → đèn', 'Sun → panel → power → lamp', { size: 23, weight: 800, fill: INK, enSize: 18 });
    return card(s, 192);
  })();

  var picLimits = (function () {
    var s = '<rect x="14" y="14" width="178" height="186" rx="12" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>';
    s += '<rect x="208" y="14" width="178" height="186" rx="12" fill="#1e293b" stroke="' + AMBER + '" stroke-width="2.5"/>';
    s += sunIcon(58, 52, 14) + turbineIcon(132, 66);
    s += T(103, 154, 'Không khói', 'No smoke', { size: 23, weight: 800, fill: GREEN, enSize: 18 });
    s += '<path d="M262,34 a22,22 0 1 0 16,36 a18,18 0 0 1 -16,-36 z" fill="#fef08a"/>' + solarPanelIcon(306, 78, 60, 34);
    s += '<rect x="214" y="126" width="166" height="68" rx="8" fill="#fef3c7"/>' + T(297, 154, 'Đêm: pin nghỉ', 'Night: no power', { size: 23, weight: 800, fill: AMBER, enSize: 18 });
    return card(s, 214);
  })();

  function bulb(cx, cy, on) {
    return '<g class="obj-bulb"><circle cx="' + cx + '" cy="' + cy + '" r="26" fill="' + (on ? '#facc15' : '#e2e8f0') + '" stroke="' + (on ? '#ca8a04' : '#64748b') + '" stroke-width="3"/>' +
      '<path d="M' + (cx - 9) + ',' + (cy + 4) + ' L' + (cx - 4) + ',' + (cy - 8) + ' L' + cx + ',' + (cy + 4) + ' L' + (cx + 4) + ',' + (cy - 8) + ' L' + (cx + 9) + ',' + (cy + 4) + '" fill="none" stroke="#475569" stroke-width="2.5"/>' +
      '<rect x="' + (cx - 11) + '" y="' + (cy + 24) + '" width="22" height="16" rx="3" fill="#94a3b8" stroke="#475569" stroke-width="2"/></g>';
  }
  var picSave = card(bulb(90, 52, true) + arrow(144, 60, 256, 60, GREEN) + bulb(310, 52, false) +
    T(200, 130, 'Ra khỏi phòng thì tắt đèn', 'Leaving? Switch off the light', { size: 23, weight: 800, fill: INK, enSize: 18 }), 174);

  /* ---------- Question figures ---------- */
  // c2: Wind turbine -> lighthouse
  var figC2 = (function () {
    var s = '<line x1="20" y1="68" x2="72" y2="68" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>';
    s += '<line x1="28" y1="86" x2="66" y2="86" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>';
    s += turbineIcon(150, 76);
    s += arrow(196, 86, 250, 86, BLUE);
    s += '<polygon points="292,140 304,58 326,58 338,140" fill="#f8fafc" stroke="#dc2626" stroke-width="3"/>';
    s += '<circle cx="315" cy="46" r="14" fill="#facc15" stroke="#ca8a04" stroke-width="2.5"/>';
    s += T(150, 168, 'Tua-bin gió', 'Wind turbine', { size: 23, weight: 700, fill: BLUE, enSize: 18 });
    s += T(315, 168, 'Hải đăng', 'Lighthouse', { size: 23, weight: 700, fill: RED, enSize: 18 });
    return card(s, 210);
  })();

  // p1: Wind turbines on hill
  var figP1 = (function () {
    var s = '<path d="M0,152 Q120,104 240,136 T400,126 L400,200 L0,200 Z" fill="#bbf7d0"/>';
    s += turbineIcon(110, 78) + turbineIcon(230, 88) + turbineIcon(330, 86);
    s += '<line x1="18" y1="48" x2="64" y2="48" stroke="#0284c7" stroke-width="3.5" stroke-linecap="round"/>';
    s += '<line x1="24" y1="64" x2="68" y2="64" stroke="#0284c7" stroke-width="3.5" stroke-linecap="round"/>';
    s += T(200, 168, 'Cánh đồng điện gió', 'Wind turbine farm', { size: 23, weight: 800, fill: INK, enSize: 18 });
    return card(s, 212);
  })();

  // p2: Suối chảy mạnh và suối chỉ còn chảy lờ đờ
  var figP2 = (function () {
    function stream(cx, h) {
      return '<path d="M' + (cx - 80) + ',134 L' + (cx + 80) + ',134 L' + (cx + 80) + ',150 L' + (cx - 80) + ',150 Z" fill="#a16207"/>' +
        '<rect x="' + (cx - 80) + '" y="' + (134 - h) + '" width="160" height="' + h + '" fill="#38bdf8"/>' +
        '<circle cx="' + cx + '" cy="76" r="44" fill="none" stroke="#92400e" stroke-width="6"/>' +
        [0, 45, 90, 135].map(function (a) { return '<line x1="' + (cx - 44) + '" y1="76" x2="' + (cx + 44) + '" y2="76" stroke="#92400e" stroke-width="4" transform="rotate(' + a + ' ' + cx + ' 76)"/>'; }).join('');
    }
    return card(stream(100, 32) + stream(300, 12) +
      T(100, 178, 'Tháng trước', 'Last month', { size: 23, weight: 700, fill: BLUE, enSize: 18 }) +
      T(300, 178, 'Tháng này', 'This month', { size: 23, weight: 700, fill: AMBER, enSize: 18 }), 218);
  })();

  // p4: Small solar circuit with switch & bulb
  var figP4 = (function () {
    var s = sunIcon(64, 38, 14) + solarPanelIcon(30, 84, 68, 42);
    s += '<polyline points="98,96 200,96" fill="none" stroke="#334155" stroke-width="3.5"/>';
    s += '<line x1="200" y1="96" x2="236" y2="76" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>';
    s += '<circle cx="200" cy="96" r="4.5" fill="' + INK + '"/><circle cx="240" cy="96" r="4.5" fill="' + INK + '"/>';
    s += '<polyline points="240,96 320,96 320,126" fill="none" stroke="#334155" stroke-width="3.5"/>';
    s += '<circle cx="320" cy="144" r="18" fill="#e2e8f0" stroke="#475569" stroke-width="3"/>';
    s += '<polyline points="320,162 320,180 64,180 64,126" fill="none" stroke="#334155" stroke-width="3.5"/>';
    s += T(220, 48, 'Công tắc', 'Switch', { size: 23, weight: 800, fill: RED, enSize: 18 });
    return card(s, 200);
  })();

  // a2: Park solar streetlamp (open sun vs under tree)
  var figA2 = (function () {
    var s = sunIcon(100, 38, 16);
    s += '<line x1="100" y1="96" x2="100" y2="174" stroke="#475569" stroke-width="5"/>';
    s += solarPanelIcon(76, 82, 48, 18);
    s += T(100, 204, 'Chỗ thoáng', 'Open sun', { size: 23, weight: 800, fill: GREEN, enSize: 18 });
    // Tree shading lamp on right
    s += '<rect x="328" y="114" width="18" height="60" fill="#92400e"/>';
    s += '<circle cx="316" cy="76" r="46" fill="#22c55e" stroke="#15803d" stroke-width="2.5"/>';
    s += '<line x1="286" y1="108" x2="286" y2="174" stroke="#475569" stroke-width="5"/>';
    s += solarPanelIcon(262, 94, 48, 18);
    s += T(296, 204, 'Dưới tán cây', 'Under tree', { size: 23, weight: 800, fill: AMBER, enSize: 18 });
    return card(s, 246);
  })();

  /* ---------- Summary 4-box map & 4 key-point drawings ---------- */
  var kp1Svg = card(sunIcon(76, 70, 18) + turbineIcon(200, 68) + waterWheelIcon(324, 78) +
    T(200, 152, 'Nắng, gió, nước chảy', 'Sun, wind, flowing water', { size: 23, weight: 800, fill: INK, enSize: 18 }), 196);
  var kp2Svg = card(solarPanelIcon(54, 46, 76, 44) + arrow(146, 68, 202, 68, BLUE) +
    bulb(256, 60, true) +
    T(200, 148, 'Dùng thẳng hoặc làm điện', 'Use directly or make power', { size: 23, weight: 800, fill: INK, enSize: 18 }), 192);
  var kp3Svg = picLimits;
  var kp4Svg = picSave;

  var figSummary = (function () {
    var W = 400, H = 416;
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg"><rect width="' + W + '" height="' + H + '" fill="#f8fafc"/>';
    var boxes = [
      { x: 10, y: 12, col: AMBER, bg: '#fef3c7', vi: '1. Nắng, gió', en: '1. Sun, wind', v2: 'và nước chảy', e2: 'flowing water' },
      { x: 204, y: 12, col: BLUE, bg: '#e0f2fe', vi: '2. Dùng thẳng', en: '2. Direct use', v2: 'hay làm điện', e2: 'or make power' },
      { x: 10, y: 214, col: GREEN, bg: '#dcfce7', vi: '3. Không khói', en: '3. No smoke', v2: 'có lúc yếu', e2: 'can dip low' },
      { x: 204, y: 214, col: PURPLE, bg: '#f3e8ff', vi: '4. Tiết kiệm', en: '4. Save power', v2: 'và an toàn', e2: 'and stay safe' }
    ];
    boxes.forEach(function (b) {
      s += '<rect class="sum-box" x="' + b.x + '" y="' + b.y + '" width="186" height="190" rx="14" fill="' + b.bg + '" stroke="' + b.col + '" stroke-width="2.5"/>';
      s += T(b.x + 93, b.y + 52, b.vi, b.en, { size: 22, weight: 800, fill: b.col, enSize: 18 });
      s += T(b.x + 93, b.y + 132, b.v2, b.e2, { size: 22, weight: 700, fill: INK, enSize: 18 });
    });
    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 's5-clean-energy',
    version: 1,
    minutes: 25,
    summary: q('Khám phá cách con người dùng nắng, gió và nước chảy trực tiếp hoặc để tạo ra điện, cùng cách dùng tiết kiệm, an toàn.',
      'Explore how people use sunshine, wind and flowing water directly or to make electricity, safely and wisely.'),

    terms: [
      { vi: 'tấm pin mặt trời', en: 'solar panel', note: q('thiết bị đón ánh sáng Mặt Trời để tạo ra điện', 'a device that uses sunlight to make electricity') },
      { vi: 'bình nước nóng mặt trời', en: 'solar water heater', note: q('thiết bị dùng năng lượng Mặt Trời để làm nóng nước, không tạo điện', 'a device that uses sunlight to heat water, not make electricity') },
      { vi: 'tua-bin gió', en: 'wind turbine', note: q('cánh quạt quay nhờ gió thổi để chạy máy phát điện', 'blades turned by wind to drive a generator') },
      { vi: 'nhà máy thuỷ điện', en: 'hydroelectric plant', note: q('nơi dòng nước chảy mạnh làm quay tua-bin tạo ra điện', 'a plant where flowing water turns turbines to make electricity') }
    ],

    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Năng lượng mặt trời, gió, nước chảy Khoa học 5', 'Clean energy Grade 5 (Vietnamese)'),
        url: search('Năng lượng mặt trời gió nước chảy Khoa học lớp 5') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Năng lượng mặt trời, gió và nước (tiếng Anh)', 'Solar, wind and water energy for kids (English)'),
        url: search('solar wind hydro renewable energy for kids') }
    ],

    steps: {
      /* 1. HOOK */
      hook: {
        scenario: q('Hai nhà cùng lắp thiết bị đón nắng trên mái. Nhà A có nước nóng để tắm; nhà B thắp sáng đèn và chạy quạt.',
          'Two houses put sun devices on their roofs. House A gets hot water for showers; House B powers lamps and fans.'),
        figure: { svg: figHook, alt: q('Hai ngôi nhà dưới Mặt Trời. Nhà A có bình trụ trên mái làm nóng nước. Nhà B có tấm phẳng màu xanh trên mái giúp đèn sáng.', 'Two houses under the Sun. House A has a roof tank making hot water. House B has a blue flat panel powering lights.') },
        prompt: q('Thiết bị trên mái Nhà B là gì?', 'What device is on the roof of House B?'),
        options: [
          { text: q('Bình nước nóng mặt trời', 'Solar water heater') },
          { text: q('Tấm pin mặt trời', 'Solar panel') },
          { text: q('Cánh buồm đón gió', 'Wind sail') }
        ],
        answer: 1,
        reveal: q('Tấm pin mặt trời biến ánh sáng Mặt Trời thành điện để chạy đèn, quạt. Còn bình nước nóng mặt trời chỉ làm nóng nước.',
          'A solar panel turns sunlight into electricity for lamps and fans. A solar water heater only heats water.')
      },

      /* 2. EXPLORE */
      explore: {
        intro: q('**Làng năng lượng sạch:** đoán trước, rồi chọn buổi và mức gió để thắp đèn cho làng (hình minh hoạ, không phải số đo thật).',
          '**Clean energy village:** guess first, then pick the time of day and the wind to light the village lamps (illustration only, not real measurements).'),
        widget: 's5-clean-energy/village',
        tasks: [
          { id: 't-predict', auto: true, text: q('Ở **Đoán trước**, đoán xem tối lặng gió thiết bị nào còn cho điện.', 'In **Predict**, guess which device still works on a calm night.') },
          { id: 't-night-wind', auto: true, text: q('Mở **Thử nghiệm làng**. Trời tối, tìm mức gió để 6 đèn cùng sáng.', 'Open **Village lab**. At night, find the wind that lights 6 lamps.') },
          { id: 't-all-lamps', auto: true, text: q('Tìm một lúc cả 8 đèn cùng sáng.', 'Find a time when all 8 lamps are lit.') }
        ]
      },

      /* 3. WHY */
      why: {
        blocks: [
          { type: 'chain', title: q('Nắng, gió, nước chảy giúp ta thế nào?', 'How do sun, wind and flowing water help us?'), items: [
            { svg: picDirect, alt: q('Ba cách dùng trực tiếp: phơi thóc dưới nắng, thuyền buồm nhờ gió, cối xay nước nhờ dòng chảy.', 'Three direct uses: drying rice in the sun, sailboat in the wind, watermill in a stream.'),
              text: q('Có thể dùng thẳng: phơi thóc, đẩy thuyền buồm, quay cối nước.', 'We can use them directly: drying rice, sailing boats, turning watermills.') },
            { svg: picElectric, alt: q('Sơ đồ chuỗi: Mặt Trời chiếu vào tấm pin mặt trời tạo ra điện làm sáng bóng đèn.', 'Energy chain: Sun shines on a solar panel, making electricity to light a bulb.'),
              text: q('Hoặc làm ra điện: nắng → tấm pin → điện → đèn sáng.', 'Or make electricity: sun → solar panel → electricity → lit lamp.') },
            { svg: picLimits, alt: q('Bên trái ban ngày: Mặt Trời và tua-bin gió, không có khói. Bên phải ban đêm: Mặt Trăng và tấm pin không tạo ra điện.', 'Left, daytime: the Sun and a wind turbine, no smoke. Right, night: the Moon and a panel making no power.'),
              text: q('Các nguồn này không sinh khói khi chạy, nhưng có lúc yếu hoặc nghỉ.', 'These sources make no smoke when running, but can be weak or stop.') },
            { svg: picSave, alt: q('Bóng đèn đang sáng, mũi tên sang bóng đèn đã tắt.', 'A lit bulb, then an arrow to a bulb that is off.'),
              text: q('Dù điện làm từ nguồn nào, ta vẫn cần dùng điện tiết kiệm.', 'Whatever makes the electricity, we still need to use it wisely.') }
          ] },

          { type: 'text', text: q('Tấm pin mặt trời cần ánh sáng, không cần nóng. Khi nhiều mây, pin tạo ít điện hơn.',
            'Solar panels need light, not heat. On cloudy days they still make electricity, just less.') },

          { type: 'check', question: { id: 's5ce-c1', type: 'mcq',
            prompt: q('Việc nào dưới đây biến năng lượng tự nhiên thành điện chứ không dùng trực tiếp?',
              'Which activity turns natural energy into electricity rather than using it directly?'),
            options: [
              { text: q('Phơi quần áo ướt ngoài sân nắng gió', 'Drying wet clothes in sun and breeze'), feedback: q('Phơi quần áo là dùng trực tiếp nắng và gió làm khô, chưa tạo ra điện.', 'Drying clothes uses sun and breeze directly without making electricity.') },
              { text: q('Chiếu nắng vào tấm pin để sạc đèn', 'Using a solar panel to charge a lamp'), correct: true, feedback: q('Đúng rồi. Tấm pin mặt trời biến ánh sáng thành điện năng tích trữ cho đèn.', 'Right. A solar panel turns sunlight into electricity stored for the lamp.') },
              { text: q('Giương buồm để gió đẩy thuyền chạy', 'Hoisting a sail so wind pushes a boat'), feedback: q('Thuyền buồm dùng trực tiếp sức đẩy của gió, không biến thành điện.', 'A sailboat uses the push of wind directly, not electricity.') }
            ],
            explain: q('Phơi quần áo và thuyền buồm là dùng trực tiếp. Chiếu nắng vào tấm pin mặt trời để sạc đèn là biến thành điện.',
              'Drying clothes and sailing use energy directly. Using a solar panel to charge a lamp makes electricity.') } },

          { type: 'callout', kind: 'myth', text: q('**“Ban đêm tấm pin vẫn làm ra điện mạnh nhờ ánh trăng.”** Chưa đúng. Ánh trăng rất yếu nên ban đêm tấm pin hầu như không tạo được điện.',
            '**“At night solar panels still make strong power from moonlight.”** Not true. Moonlight is far too weak, so solar panels make almost no power at night.') },

          { type: 'check', question: { id: 's5ce-c2', type: 'mcq',
            prompt: q('Chuỗi nào mô tả đúng cách ngọn hải đăng sáng lên nhờ trạm điện gió?',
              'Which chain correctly describes how the wind station lights up the lighthouse?'),
            figure: { svg: figC2, alt: q('Gió thổi làm quay tua-bin gió, mũi tên nối sang ngọn hải đăng có đèn sáng.', 'Wind turns a wind turbine, with an arrow pointing to a lit lighthouse.') },
            options: [
              { text: q('Gió → tua-bin gió → điện → đèn sáng', 'Wind → turbine → electricity → lit lamp'), correct: true, feedback: q('Chính xác. Gió làm quay tua-bin, tạo ra điện truyền tới làm sáng đèn hải đăng.', 'Exactly. Wind turns the turbine, making electricity that lights the lighthouse.') },
              { text: q('Điện → gió → tua-bin gió → đèn sáng', 'Electricity → wind → turbine → lit lamp'), feedback: q('Hãy nhìn xem thứ gì có sẵn ngoài tự nhiên để làm quay cánh tua-bin trước.', 'Think about what exists in nature first to spin the turbine blades.') },
              { text: q('Tua-bin gió → gió → nắng → đèn sáng', 'Wind turbine → wind → sun → lit lamp'), feedback: q('Tua-bin không tạo ra gió hay nắng. Con lần lại từ nguồn năng lượng ban đầu.', 'A turbine does not make wind or sun. Trace from the starting natural source.') }
            ],
            explain: q('Năng lượng đi từ nguồn tự nhiên (gió) làm quay tua-bin gió để tạo ra điện, rồi điện làm sáng đèn hải đăng.',
              'Energy starts from wind turning the turbine to make electricity, which lights the lighthouse.') } },

          { type: 'callout', kind: 'warning', text: q('**An toàn:** không nhìn thẳng Mặt Trời; không trèo mái nhà xem tấm pin, không nghịch đường điện, không lại gần tua-bin, không chơi dưới chân đập hay cửa xả nước.',
            '**Safety:** never look straight at the Sun; never climb roofs to inspect panels, touch wires, go near turbines, or play below dams or spillways.') }
        ]
      },

      /* 4. SUMMARY */
      summary: {
        figure: { svg: figSummary,
          alt: q('Sơ đồ 4 ô tóm tắt: 1. Ba nguồn nắng, gió, nước chảy; 2. Dùng trực tiếp hoặc làm ra điện; 3. Không sinh khói nhưng có lúc yếu; 4. Tiết kiệm điện và giữ an toàn.',
            '4-box summary: 1. Three sources sun, wind, flowing water; 2. Direct use or making electricity; 3. No smoke yet can dip low; 4. Save electricity and stay safe.'),
          caption: q('Bốn ý chính về năng lượng nắng, gió và nước chảy.', 'Four key ideas on sun, wind and flowing water energy.') },
        keyPoints: [
          { svg: kp1Svg, alt: q('Mặt Trời, tua-bin gió và guồng nước chảy.', 'Sun, wind turbine and flowing waterwheel.'),
            text: q('Nắng, gió, nước chảy đều mang năng lượng.', 'Sun, wind and water all carry energy.') },
          { svg: kp2Svg, alt: q('Tấm pin mặt trời tạo ra điện thắp đèn.', 'Solar panel making electricity for a lamp.'),
            text: q('Có thể dùng thẳng hoặc làm ra điện.', 'Use them directly or make electricity.') },
          { svg: kp3Svg, alt: q('Nguồn sạch không sinh khói nhưng có lúc yếu.', 'Clean sources make no smoke yet dip low.'),
            text: q('Không sinh khói nhưng có lúc yếu.', 'No smoke, yet weak at some times.') },
          { svg: kp4Svg, alt: q('Tắt đèn khi ra khỏi phòng để tiết kiệm điện.', 'Switch off lights when leaving to save power.'),
            text: q('Vẫn luôn cần tiết kiệm và an toàn.', 'Always save power and stay safe.') }
        ],
        links: [
          { lesson: 's5-circuit', note: q('Điện từ tấm pin hay tua-bin cũng chỉ làm đèn sáng khi mạch điện kín.', 'Electricity from a panel or a turbine still lights a lamp only when the circuit is closed.') },
          { lesson: 's4-wind', note: q('Lớp 4 con đã biết gió sinh ra do không khí chuyển động. Lớp 5 con thấy gió có thể đẩy buồm và quay tua-bin phát điện.', 'In grade 4 you learned wind is moving air. Now you see wind can sail boats and spin turbines.') }
        ]
      },

      /* 5. PRACTICE (4 MCQ questions, 3 options each) */
      practice: {
        questions: [
          { id: 's5ce-p1', type: 'mcq', kind: 'find-error',
            prompt: q('Thấy cánh tua-bin gió quay trên đồi, Minh nói: “Quạt to thế chắc tốn nhiều điện lắm!” Minh nhầm ở đâu?', 'Seeing wind turbines turn on a hill, Minh says, “Such big fans must use a lot of electricity!” What is the mistake?'),
            figure: { svg: figP1, alt: q('Ba cột tua-bin gió trên đồi xanh, có gió thổi ngang qua.', 'Three wind turbines on a green hill with wind blowing past.') },
            options: [
              { text: q('Quạt này chỉ chạy ban ngày', 'These fans run only by day'), feedback: q('Tua-bin quay cả ngày lẫn đêm, miễn là có gió. Con nghĩ xem thứ gì đẩy cánh quay.', 'Turbines turn day and night whenever it is windy. What pushes the blades?') },
              { text: q('Gió làm cánh quay để tạo ra điện', 'Wind turns the blades to make electricity'), correct: true, feedback: q('Chính xác! Tua-bin làm việc ngược với quạt máy.', 'Exactly! A turbine works the opposite way to a fan.') },
              { text: q('Quạt này dùng điện mặt trời nên không tốn', 'These fans run on solar power, so it is free'), feedback: q('Cánh tua-bin không cần điện để quay. Con nhìn luồng gió trong hình.', 'The blades need no electricity to turn. Look at the wind in the picture.') }
            ],
            explain: q('Quạt máy dùng điện để tạo ra gió. Tua-bin thì ngược lại: gió đẩy cánh quay để tạo ra điện.', 'A fan uses electricity to make wind. A turbine does the opposite: wind turns it to make electricity.') },

          { id: 's5ce-p2', type: 'mcq', kind: 'what-if',
            prompt: q('Một bản dùng guồng nước bên suối để làm ra điện. Nếu cả tháng không mưa, suối chỉ còn chảy lờ đờ thì sao?', 'A village makes electricity with a waterwheel by a stream. What if no rain falls for a month and the stream barely flows?'),
            figure: { svg: figP2, alt: q('Hai hình cùng một guồng nước. Tháng trước nước suối dâng cao, tháng này nước chỉ còn một lớp mỏng.', 'The same waterwheel twice. Last month the stream was deep; this month only a thin layer of water is left.') },
            options: [
              { text: q('Điện vẫn như cũ, suối còn nước', 'The same power, water is left'), feedback: q('Đúng là suối còn nước. Nhưng dòng nước yếu thì đẩy guồng mạnh hay nhẹ?', 'True, some water is left. But how hard can a weak stream push the wheel?') },
              { text: q('Điện nhiều hơn, vì guồng đỡ bị nước cản', 'More power, as less water gets in the way'), feedback: q('Nước không cản guồng mà đẩy guồng quay. Con nhìn lại hai mực nước.', 'Water does not block the wheel; it pushes it round. Compare the two water levels.') },
              { text: q('Guồng quay chậm lại, điện ít đi', 'The wheel slows down and power drops'), correct: true, feedback: q('Đúng rồi! Dòng nước yếu thì đẩy guồng yếu.', 'Right! A weak stream pushes the wheel weakly.') }
            ],
            explain: q('Dòng nước chảy đẩy guồng quay. Suối cạn thì đẩy yếu, guồng quay chậm nên làm ra ít điện hơn.', 'Flowing water turns the wheel. A low stream pushes weakly, so the wheel turns slowly and makes less electricity.') },

          { id: 's5ce-p3', type: 'mcq', kind: 'explain',
            prompt: q('Vì sao một địa phương thường kết hợp nhiều nguồn điện như mặt trời, gió và thuỷ điện thay vì chỉ dựa vào một nguồn?',
              'Why does a region often combine solar, wind and hydro power instead of relying on only one source?'),
            options: [
              { text: q('Mỗi nguồn có lúc yếu, kết hợp sẽ ổn định', 'Each source dips, so mixing stays steady'), correct: true, feedback: q('Đúng rồi. Đêm không có nắng, có ngày lặng gió hay mùa khô cạn nước, nên kết hợp sẽ bù nhau.', 'Right. Nights lack sun, calm days lack wind and dry seasons lower rivers, so mixing balances them.') },
              { text: q('Vì tấm pin chỉ chạy được khi có gió mạnh', 'Because solar panels only work in strong wind'), feedback: q('Tấm pin cần ánh sáng Mặt Trời chứ không cần gió. Con nghĩ tới lúc trời tối hay lặng gió.', 'Solar panels need sunlight, not wind. Think about night-time or calm days.') },
              { text: q('Vì dùng nhiều nguồn thì không cần tiết kiệm', 'Because using several sources removes saving'), feedback: q('Dù có nhiều nguồn sạch, việc sản xuất và truyền tải điện vẫn tốn công sức, nên luôn cần tiết kiệm.', 'Even with several clean sources, making and sending power takes resources, so saving still matters.') }
            ],
            explain: q('Nắng yếu khi đêm, gió yếu khi lặng gió, nước ít vào mùa khô. Kết hợp nhiều nguồn giúp lưới điện ổn định hơn.',
              'Sun fades at night, wind stops in calm weather and water drops in dry seasons. Mixing sources keeps power steadier.') },

          { id: 's5ce-p4', type: 'mcq', kind: 'connect',
            prompt: q('Nối bài Mạch điện: trời nắng to mà bóng đèn trong mạch này không sáng. Vì sao?', 'Linking Circuits: it is very sunny, yet the bulb in this circuit is not lit. Why?'),
            figure: { svg: figP4, alt: q('Tấm pin mặt trời dưới nắng nối dây với công tắc và bóng đèn. Cần công tắc đang nhấc lên, không chạm đầu bên kia.', 'A solar panel in the sun wired to a switch and a bulb. The switch lever is raised and does not touch the other end.') },
            options: [
              { text: q('Tấm pin chưa đủ nóng để làm ra điện', 'The panel is not hot enough yet'), feedback: q('Tấm pin cần ánh sáng chứ không cần nóng, mà trời đang nắng to. Con dò theo dây dẫn xem.', 'A panel needs light, not heat, and it is sunny. Follow the wires round the circuit.') },
              { text: q('Mạch đang hở ở chỗ công tắc', 'The circuit is open at the switch'), correct: true, feedback: q('Chính xác! Đóng công tắc thì mạch kín, đèn sáng.', 'Exactly! Close the switch and the circuit is complete, so the bulb lights.') },
              { text: q('Đèn còn phải chờ có gió', 'The bulb is waiting for wind'), feedback: q('Mạch này lấy điện từ tấm pin, không cần gió. Con dò theo dây dẫn xem.', 'This circuit gets power from the panel, not wind. Follow the wires round the circuit.') }
            ],
            explain: q('Tấm pin làm ra điện, nhưng công tắc đang mở nên mạch hở. Mạch phải kín thì đèn mới sáng.', 'The panel can supply electricity, but the open switch breaks the circuit. The circuit must be closed to light the bulb.') }
        ]
      },

      /* 6. APPLY (2 real-world MCQ questions) */
      apply: {
        intro: q('Từ đèn đường công viên tới những đập thuỷ điện lớn, hiểu ưu điểm và hạn chế giúp con người dùng năng lượng thông minh hơn.',
          'From park streetlamps to large hydro dams, knowing benefits and limits helps people use energy wisely.'),
        questions: [
          { id: 's5ce-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Khi chạy, thuỷ điện và điện mặt trời không sinh khói. Vậy lúc xây công trình lớn, người ta vẫn phải cân nhắc điều gì?', 'Hydro and solar plants make no smoke when running. What must people still weigh up before building big ones?'),
            options: [
              { text: q('Nắng và nước ở nơi đó sẽ bị dùng hết', 'The sun and water there will be used up'), feedback: q('Ngày mai Mặt Trời lại chiếu, mưa lại rơi xuống sông. Con nghĩ tới chỗ đất và dòng sông nơi xây.', 'The Sun shines again and rain refills rivers. Think about the land and the river at the site.') },
              { text: q('Dòng sông đổi khác và mất nhiều đất', 'The river changes and much land is taken'), correct: true, feedback: q('Đúng rồi! Đập làm thay đổi dòng sông, còn cánh đồng pin cần nhiều đất.', 'Right! Dams change rivers, and solar farms need a lot of land.') },
              { text: q('Phải đốt thêm than mới có điện', 'Extra coal must be burnt'), feedback: q('Hai loại này chạy nhờ nước chảy và ánh sáng, không cần đốt than.', 'These run on flowing water and light, with no coal to burn.') }
            ],
            explain: q('Đập thuỷ điện làm thay đổi dòng sông và nơi sống của cá. Cánh đồng pin chiếm nhiều đất. Vì thế ta vẫn cần tiết kiệm điện.', 'Dams change rivers and the places fish live. Solar farms take up a lot of land. So we still need to save electricity.') },

          { id: 's5ce-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Công viên lắp cột đèn đường có gắn tấm pin mặt trời ở đỉnh cột để tự sáng ban đêm. Nên đặt cột đèn ở đâu?',
              'A park installs streetlamps with solar panels on top to light up at night. Where should each lamp be placed?'),
            figure: { svg: figA2, alt: q('So sánh hai vị trí đặt cột đèn năng lượng mặt trời: bên trái ở chỗ thoáng nắng, bên phải bị tán cây rậm che khuất.', 'Comparing two spots for a solar streetlamp: left in open sun, right shaded under a thick tree.') },
            options: [
              { text: q('Chỗ thoáng nắng, không bị tán cây che', 'In open sun, away from tree shade'), correct: true, feedback: q('Chính xác. Tấm pin cần đón nhiều ánh sáng ban ngày để nạp đủ điện cho đèn sáng buổi tối.', 'Exactly. The panel needs open daylight to charge enough electricity for the night.') },
              { text: q('Dưới tán cây rậm để tấm pin đỡ bị nóng', 'Under dense tree shade to keep it cool'), feedback: q('Bóng cây che khuất ánh sáng Mặt Trời làm tấm pin tạo ra rất ít điện để sạc đèn.', 'Tree shade blocks sunlight, leaving the solar panel with too little power to charge.') },
              { text: q('Trong mái hiên kín để đèn tránh gió thổi', 'Inside a covered porch away from wind'), feedback: q('Mái hiên che mất ánh nắng chiếu vào tấm pin, nên đèn không nạp được điện ban ngày.', 'A covered roof blocks sunlight from reaching the solar panel during the day.') }
            ],
            explain: q('Tấm pin mặt trời cần ánh sáng trực tiếp để nạp điện ban ngày cho đèn sáng buổi tối, nên cần đặt ở chỗ thoáng, không bị bóng che.',
              'Solar panels need direct light by day to charge the night lamp, so place them in open, unshaded spots.') }
        ],
        mission: q('**Thử ở nhà (cùng người lớn):** quan sát quanh khu phố xem có nhà nào lắp tấm pin mặt trời hoặc bình nước nóng mặt trời không, và ghi lại 2 việc gia đình con làm để tiết kiệm điện. Luôn quan sát từ mặt đất, không trèo mái nhà và không nhìn thẳng Mặt Trời.',
          '**Try at home (with an adult):** spot any solar panels or solar water heaters in your neighbourhood from ground level, and list 2 ways your family saves electricity. Never climb roofs and never look straight at the Sun.')
      },

      /* 7. REVIEW (5 cards) */
      review: {
        cards: [
          { id: 'r-direct', front: q('Kể hai cách dùng trực tiếp nắng, gió hoặc nước chảy mà không cần làm ra điện.', 'Name two direct uses of sun, wind or flowing water without making electricity.'),
            back: q('Phơi thóc, phơi quần áo dưới nắng gió; gió đẩy thuyền buồm; nước chảy quay cối xay nước.', 'Drying rice or clothes in sun and breeze; wind pushing sailboats; flowing water turning watermills.') },
          { id: 'r-panel-heater', front: q('Tấm pin mặt trời khác bình nước nóng mặt trời ở điểm nào?', 'How is a solar panel different from a solar water heater?'),
            back: q('Tấm pin mặt trời tạo ra điện, còn bình nước nóng mặt trời dùng nắng để làm nóng nước.', 'A solar panel makes electricity, while a solar water heater heats water.') },
          { id: 'r-turbine', front: q('Tua-bin gió khác chiếc quạt máy ở nhà như thế nào?', 'How is a wind turbine different from a home electric fan?'),
            back: q('Quạt máy dùng điện để tạo gió; tua-bin gió dùng sức gió quay cánh để tạo ra điện.', 'A fan uses electricity to make wind; a wind turbine uses wind to make electricity.') },
          { id: 'r-weak', front: q('Vì sao cần kết hợp nhiều nguồn sạch và vẫn phải tiết kiệm điện?', 'Why combine several clean sources and still save electricity?'),
            back: q('Mỗi nguồn đều có lúc yếu (đêm, lặng gió, mùa khô) và việc xây công trình vẫn ảnh hưởng sông, đất.', 'Each source dips at times (night, calm air, dry season) and building plants still affects rivers and land.') },
          { id: 'r-safe', front: q('Khi gặp tấm pin trên mái nhà, cột tua-bin gió hay cửa xả đập thuỷ điện, cần nhớ quy tắc an toàn nào?', 'What safety rules apply near roof panels, wind turbines or hydro dam spillways?'),
            back: q('Không trèo mái nhà, không nghịch đường điện, không lại gần tua-bin, không chơi dưới chân đập và không nhìn thẳng Mặt Trời.', 'Never climb roofs, touch wires, approach turbines, play below dams, or look straight at the Sun.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
