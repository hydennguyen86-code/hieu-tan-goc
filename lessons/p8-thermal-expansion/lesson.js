/* [Gemini] Lô LO-3 — KHTN 8 KNTT, Chương VI Bài 29 (Sự nở vì nhiệt). Tự soạn 100%.
 * Version 3 (26/12/2026): three guess-first games, six short why lines with one picture each. Sources opened 2026-12-26:
 *  - Particles move more and sit farther apart; change of length grows with length and temperature change; coefficients of iron, copper, aluminum, alcohol, gases;
 *    blocked expansion, bridge joints, buckled tracks; water densest at 4 °C; how a pond freezes:
 *    OpenStax, College Physics 2e, 13.2, https://openstax.org/books/college-physics-2e/pages/13-2-thermal-expansion-of-solids-and-liquids
 *  - Forces between particles in solids and gases: OpenStax, 11.1, https://openstax.org/books/college-physics-2e/pages/11-1-what-is-a-fluid
 *  - A bimetallic strip bends one way when heated, the other way when cooled; switch in a household iron: Wikipedia, https://en.wikipedia.org/wiki/Bimetallic_strip
 *  - Hot rails expand, large forces, buckling: Network Rail, https://www.networkrail.co.uk/stories/why-rails-buckle-in-britain/
 *  - Deep lake under ice: 0 °C below the ice, near 4 °C at the base; a shallow windy lake can cool to near 0 °C: Wikipedia, https://en.wikipedia.org/wiki/Dimictic_lake
 *  - Fresh water takes up about 9% more room when it freezes: Wikipedia, https://en.wikipedia.org/wiki/Ice */
(function (root) {
  'use strict';
  var S = root.KL.svg, T = S.t, card = S.card;
  var INK = '#334155', RED = '#b91c1c', BLUE = '#0369a1', COPPER = '#d97706';
  function label(x, y, vi, en, color, anchor) { return T(x, y, vi, en, { size: 23, weight: 800, fill: color || INK, anchor: anchor || 'middle' }); }

  /* 1. Hook figure: assumed 200 m steel tower, about 7 cm taller when 30 °C warmer (200 × 0.000012 × 30 ≈ 0.07 m); growth exaggerated */
  var picHook = (function () {
    function tower(x, top, color) {
      function at(y) { return (y - top) / (164 - top) * 26; }   // half width at height y
      function bar(y) { return ' M' + (x - at(y)).toFixed(1) + ',' + y + ' H' + (x + at(y)).toFixed(1); }
      return '<path class="tower" d="M' + (x - 26) + ',164 L' + x + ',' + top + ' L' + (x + 26) + ',164' + bar(92) + bar(116) + bar(140) + '" fill="none" stroke="' + color + '" stroke-width="4" stroke-linejoin="round"/>';
    }
    return card('<rect x="16" y="164" width="368" height="6" rx="3" fill="#94a3b8"/>' + tower(84, 60, INK) + tower(262, 38, RED) +
      '<path d="M84,60 H330" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="6 5"/>' +
      '<path class="gain" d="M300,38 V60 M292,38 H308" fill="none" stroke="#dc2626" stroke-width="4"/>' +
      label(152, 120, '200\u00a0m', '200\u00a0m') + label(350, 48, '7\u00a0cm', '7\u00a0cm', RED) +
      label(66, 200, 'Mùa đông', 'Winter', BLUE) + T(264, 200, 'Mùa hè (phóng đại)', 'Summer (exaggerated)', { size: 22, weight: 800, fill: RED }), 236);
  })();

  /* 2. Why chain 1: own values, 2 000 cm³ of each warmed from 20 °C to 50 °C, rounded. Volume change = V × 30 × coefficient
   *    (alcohol 0.00109; aluminum 0.000069; copper 0.000051; iron 0.0000354 per °C); gas at constant pressure = V × 30 / 293.
   *    Bars: 0.6 px = 1 cm³. The rows are not in order, so that the chart has to be read. */
  var picChart = card(label(200, 28, '2\u00a0000\u00a0cm³, 20\u00a0°C → 50\u00a0°C', '2,000 cm³, 20 °C → 50 °C') + [
    ['Đồng', 'Copper', 3.1, '≈ 3,1\u00a0cm³', '≈ 3.1 cm³', COPPER], ['Rượu', 'Alcohol', 65, '≈ 65\u00a0cm³', '≈ 65\u00a0cm³', '#0ea5e9'],
    ['Sắt', 'Iron', 2.1, '≈ 2,1\u00a0cm³', '≈ 2.1 cm³', '#334155'], ['Khí', 'Gas', 205, '≈ 205\u00a0cm³', '≈ 205\u00a0cm³', '#0284c7'],
    ['Nhôm', 'Aluminum', 4.1, '≈ 4,1\u00a0cm³', '≈ 4.1 cm³', '#64748b']
  ].map(function (r, i) {
    var y = 68 + i * 52, w = +(r[2] * 0.6).toFixed(1);
    return label(112, y + 20, r[0], r[1], INK, 'end') + '<rect class="bar" data-v="' + r[2] + '" x="122" y="' + y + '" width="' + w + '" height="26" fill="' + r[5] + '"/>' + label(132 + w, y + 20, r[3], r[4], '#0f172a', 'start');
  }).join('') + label(200, 352, 'Khí: áp suất không đổi', 'Gas: constant pressure', BLUE), 388);

  /* 3. Why chain 2: strip A expands more. Heated: two arcs with the same centre, A outside, B inside; curve exaggerated */
  var picBimetallic = (function () {
    function arc(r) {
      var p = [];
      for (var a = -48; a <= 48; a += 4) p.push((296 + r * Math.sin(a * Math.PI / 180)).toFixed(1) + ',' + (184 - r * Math.cos(a * Math.PI / 180)).toFixed(1));
      return p.join(' ');
    }
    return card('<rect x="20" y="92" width="150" height="12" fill="' + COPPER + '"/><rect x="20" y="104" width="150" height="12" fill="#475569"/>' +
      '<polyline class="outer" points="' + arc(112) + '" fill="none" stroke="' + COPPER + '" stroke-width="12"/><polyline class="inner" points="' + arc(100) + '" fill="none" stroke="#475569" stroke-width="12"/>' +
      label(95, 30, 'Lúc nguội', 'Cool', BLUE) + label(296, 30, 'Hơ nóng', 'Heated', RED) +
      '<rect x="20" y="152" width="24" height="12" fill="' + COPPER + '"/>' + label(54, 166, 'A nở nhiều', 'A: more', '#b45309', 'start') +
      '<rect x="20" y="206" width="24" height="12" fill="#475569"/>' + label(54, 220, 'B nở ít', 'B: less', INK, 'start') +
      label(296, 220, 'Vẽ phóng đại', 'Exaggerated', '#475569'), 254);
  })();

  /* 4. Why chain 3: deep lake in winter, ice on top and the densest water at the bottom */
  var picWater = card(
    '<rect x="12" y="10" width="376" height="60" rx="6" fill="#ffffff" stroke="#38bdf8" stroke-width="2"/>' + label(200, 36, 'Nước đá: 0\u00a0°C', 'Ice: 0 °C', BLUE) +
    '<rect x="12" y="72" width="376" height="60" fill="#e0f2fe"/>' + label(200, 98, 'Nước: 1\u00a0°C, 2\u00a0°C, 3\u00a0°C', 'Water: 1 °C, 2 °C, 3 °C', '#0c4a6e') +
    '<rect x="12" y="134" width="376" height="76" rx="6" fill="#7dd3fc"/>' + label(250, 166, 'Đáy hồ: 4\u00a0°C', 'Bottom: 4 °C', '#0c4a6e') +
    '<ellipse cx="88" cy="172" rx="24" ry="12" fill="#fde047" stroke="#ca8a04" stroke-width="2"/><polygon points="64,172 46,160 46,184" fill="#fde047" stroke="#ca8a04" stroke-width="2"/><circle cx="100" cy="169" r="2.5" fill="#1e293b"/>',
    220
  );

  /* 5. Why line 1: the same 12 particles, same size, cool and hot; the hot ones shake more and sit farther apart (exaggerated) */
  var picParticles = (function () {
    function block(cx, step, shake, fill, edge) {
      var out = '', r = 9, i, k;
      out += '<rect class="body" x="' + (cx - 1.5 * step - 20) + '" y="' + (106 - step - 20) + '" width="' + (3 * step + 40) + '" height="' + (2 * step + 40) + '" rx="8" fill="' + fill + '" stroke="' + edge + '" stroke-width="3"/>';
      for (i = 0; i < 12; i++) {
        var x = cx + (i % 4 - 1.5) * step, y = 106 + (Math.floor(i / 4) - 1) * step;
        for (k = 1; k <= shake; k++) [-1, 1].forEach(function (d) {
          var q = x + d * (r + 4 * k - 1);
          out += '<path class="shake" d="M' + q + ',' + (y - 5) + ' Q' + (q + d * 3) + ',' + y + ' ' + q + ',' + (y + 5) + '" fill="none" stroke="' + edge + '" stroke-width="2"/>';
        });
        out += '<circle class="atom" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#64748b" stroke="' + INK + '" stroke-width="2"/>';
      }
      return out;
    }
    return card(block(94, 30, 1, '#e0f2fe', BLUE) + block(290, 42, 2, '#ffedd5', RED) + label(94, 206, 'Nguội', 'Cool', BLUE) + label(290, 206, 'Nóng', 'Hot', RED) + label(200, 256, 'Vẽ phóng đại', 'Exaggerated', '#475569'), 290);
  })();

  /* 6. Why line 3: particles of a solid held in rows by strong forces (links), particles of a gas far apart without links */
  var picForces = (function () {
    var out = '<rect x="16" y="20" width="168" height="124" rx="10" fill="#f1f5f9" stroke="' + INK + '" stroke-width="3"/><rect x="216" y="20" width="168" height="124" rx="10" fill="#fff7ed" stroke="#c2410c" stroke-width="3"/>', i;
    out += '<path class="bond" d="' + [48, 82, 116].map(function (y) { return 'M46,' + y + ' H154'; }).join(' ') + ' ' + [46, 82, 118, 154].map(function (x) { return 'M' + x + ',48 V116'; }).join(' ') + '" fill="none" stroke="#dc2626" stroke-width="5"/>';
    for (i = 0; i < 12; i++) out += '<circle class="solid" cx="' + (46 + i % 4 * 36) + '" cy="' + (48 + Math.floor(i / 4) * 34) + '" r="10" fill="#64748b" stroke="' + INK + '" stroke-width="2"/>';
    [[244, 52], [318, 42], [362, 92], [286, 104], [246, 122]].forEach(function (p) { out += '<circle class="gas" cx="' + p[0] + '" cy="' + p[1] + '" r="10" fill="#fb923c" stroke="#c2410c" stroke-width="2"/>'; });
    return card(out + label(100, 176, 'Chất rắn', 'Solid') + label(300, 176, 'Chất khí', 'Gas', '#c2410c') + label(200, 232, 'Khí: áp suất không đổi', 'Gas: constant pressure', BLUE), 268);
  })();

  /* 7. Why line 4: a bimetallic strip as the switch of an iron. A (top) expands more, so the hot strip bends down, away from the contact above it. */
  var picIron = (function () {
    function circuit(x0, turn) {
      var len = 104, y0 = 132, on = !turn;
      function layer(side) {
        var p = [];
        for (var i = 0; i <= 20; i++) {
          var a = turn * i / 20, rr = turn ? len / turn : 0;
          p.push((x0 + 22 + (turn ? rr * Math.sin(a) : len * i / 20) + side * Math.sin(a)).toFixed(1) + ',' + (y0 + (turn ? rr * (1 - Math.cos(a)) : 0) - side * Math.cos(a)).toFixed(1));
        }
        return p.join(' ');
      }
      var heater = 'M' + (x0 + 44) + ',36 L' + [50, 60, 70, 80, 90, 100].map(function (d, i) { return (x0 + d) + ',' + (i % 2 ? 46 : 26); }).join(' L') + ' L' + (x0 + 106) + ',36';
      return '<path class="wire" d="M' + (x0 + 14) + ',120 V94 M' + (x0 + 14) + ',66 V36 H' + (x0 + 44) + ' M' + (x0 + 106) + ',36 H' + (x0 + 120) + ' V112" fill="none" stroke="' + INK + '" stroke-width="3"/>' +
        '<path class="heater" data-on="' + on + '" d="' + heater + '" fill="none" stroke="' + (on ? '#ea580c' : '#94a3b8') + '" stroke-width="4" stroke-linejoin="round"/>' +
        '<circle cx="' + (x0 + 14) + '" cy="80" r="14" fill="#ffffff" stroke="' + INK + '" stroke-width="3"/><path d="M' + (x0 + 6) + ',80 Q' + (x0 + 10) + ',70 ' + (x0 + 14) + ',80 Q' + (x0 + 18) + ',90 ' + (x0 + 22) + ',80" fill="none" stroke="' + INK + '" stroke-width="2.5"/>' +
        '<polyline class="more" points="' + layer(5) + '" fill="none" stroke="' + COPPER + '" stroke-width="10"/><polyline class="less" points="' + layer(-5) + '" fill="none" stroke="#475569" stroke-width="10"/>' +
        '<rect x="' + (x0 + 4) + '" y="114" width="20" height="36" rx="3" fill="#0f172a"/><circle class="contact" cx="' + (x0 + 120) + '" cy="116" r="6" fill="#dc2626" stroke="' + INK + '" stroke-width="2"/>';
    }
    return card(circuit(24, 0) + circuit(228, 0.55) + label(94, 204, 'Nguội: nối', 'Cool: on', BLUE) + label(298, 204, 'Nóng: ngắt', 'Hot: off', RED) +
      '<rect x="20" y="246" width="24" height="12" fill="' + COPPER + '"/>' + label(52, 260, 'Nở nhiều', 'Expands more', '#b45309', 'start') + '<rect x="216" y="246" width="24" height="12" fill="#475569"/>' + label(248, 260, 'Nở ít', 'Expands less', INK, 'start'), 296);
  })();

  /* 8. Why line 5: two spans of a bridge deck with an expansion gap between them; arrows: the deck grows into the gap */
  var picBridge = card('<rect x="0" y="168" width="400" height="26" fill="#bae6fd"/><path d="M60,120 V180 M182,120 V180 M218,120 V180 M340,120 V180" fill="none" stroke="#64748b" stroke-width="16"/>' +
    '<rect class="deck" x="8" y="96" width="180" height="26" fill="#cbd5e1" stroke="' + INK + '" stroke-width="3"/><rect class="deck" x="212" y="96" width="180" height="26" fill="#cbd5e1" stroke="' + INK + '" stroke-width="3"/>' +
    S.arrow(110, 109, 178, 109, '#dc2626', 5).replace('<path ', '<path class="grow" ') + S.arrow(290, 109, 222, 109, '#dc2626', 5).replace('<path ', '<path class="grow" ') +
    S.arrow(200, 62, 200, 92, BLUE, 4).replace('<path ', '<path class="point" ') + label(200, 28, 'Khe hở nhiệt', 'Expansion gap', BLUE) + label(200, 222, 'Nóng lên, mặt cầu dài ra', 'The warm deck gets longer', RED), 258);

  /* 9. Summary map: three states, one row each, and water as the exception */
  var picSummary = card(label(200, 32, 'Sự nở vì nhiệt', 'Thermal expansion') + [
    ['Chất khí', 'Gases', 'Nở nhiều nhất', 'Expand most', '#fff7ed', '#ea580c', '#c2410c'],
    ['Chất lỏng', 'Liquids', 'Nở ít hơn khí', 'Less than gases', '#f0f9ff', '#0284c7', BLUE],
    ['Chất rắn', 'Solids', 'Nở ít nhất', 'Expand least', '#f1f5f9', '#64748b', INK]
  ].map(function (r, i) {
    var y = 70 + i * 66;
    return '<rect x="8" y="' + y + '" width="384" height="60" rx="10" fill="' + r[4] + '" stroke="' + r[5] + '" stroke-width="2"/>' +
      label(22, y + 25, r[0], r[1], r[6], 'start') + label(378, y + 25, r[2], r[3], INK, 'end');
  }).join('') + label(200, 296, 'Riêng nước đặc nhất ở 4\u00a0°C', 'Water is densest at 4 °C', BLUE), 332);

  /* 10. Connect figure: the same iron ball before and after heating, drawn the same size (no answer text) */
  var picConnect = card('<circle class="ball" cx="92" cy="104" r="44" fill="#94a3b8" stroke="' + INK + '" stroke-width="4"/><circle class="ball" cx="308" cy="104" r="44" fill="#fb923c" stroke="' + RED + '" stroke-width="4"/>' +
    S.arrow(158, 104, 242, 104, INK, 5) + label(92, 38, '20\u00a0°C', '20\u00a0°C', BLUE) + label(308, 38, '300\u00a0°C', '300\u00a0°C', RED) + label(200, 64, 'm, V, D ?', 'm, V, D ?') +
    label(200, 182, 'Quả cầu sắt đặc', 'Solid iron ball'), 218);

  root.KL.registerLesson({
    id: 'p8-thermal-expansion',
    version: 3,
    minutes: 25,
    summary: {
      vi: 'Vì sao một toà tháp thép cao thêm vào mùa hè, băng kép dùng để làm gì, và nước có điểm nào khác hầu hết các chất?',
      en: 'Why does a steel tower stand taller in summer, what is a bimetallic strip for, and how is water unlike most substances?'
    },
    terms: [
      { vi: 'sự nở vì nhiệt', en: 'thermal expansion' },
      { vi: 'băng kép', en: 'bimetallic strip' },
      { vi: 'khe hở nhiệt', en: 'expansion gap' },
      { vi: 'khối lượng riêng', en: 'density' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Chất rắn, lỏng, khí nở ra khi nóng', en: 'Solids, liquids and gases expand when hot' }, url: 'https://www.youtube.com/watch?v=HVmmw4OayoE' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Sự nở vì nhiệt của các chất', en: 'How materials expand with heat' }, url: 'https://www.youtube.com/watch?v=9fuzFJNCo5I' },
      { kind: 'video', lang: 'vi', source: 'Tech12h - Kênh học tập tốt nhất', verified: '2026-12-17', title: { vi: 'Bài giảng sự nở vì nhiệt', en: 'Lesson on thermal expansion' }, url: 'https://www.youtube.com/watch?v=ozoJ1EYH5Ik' },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Sự nở vì nhiệt và ứng dụng băng kép', en: 'Thermal expansion and bimetallic strip physics' },
        url: 'https://www.youtube.com/results?search_query=thermal+expansion+bimetallic+strip+middle+school+physics'
      },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Vì sao nước đặc nhất ở 4 độ C', en: 'Anomalous expansion of water 4 degrees celsius' },
        url: 'https://www.youtube.com/results?search_query=anomalous+expansion+of+water+4+degrees+celsius+explained'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Giả sử một toà tháp thép mùa đông cao 200\u00a0m. Mùa hè nóng hơn 30\u00a0°C, người ta đo thấy tháp cao thêm khoảng 7\u00a0cm.',
          en: 'Suppose a steel tower is 200 m tall in winter. In summer it is 30 °C warmer, and the tower measures about 7 cm taller.'
        },
        prompt: {
          vi: 'Vì sao toà tháp cao thêm khoảng 7\u00a0cm?',
          en: 'Why is the tower about 7 cm taller?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Cùng một toà tháp thép: mùa đông cao 200\u00a0m, mùa hè cao thêm 7\u00a0cm (phần cao thêm vẽ phóng đại).',
            en: 'The same steel tower: 200 m tall in winter and 7 cm taller in summer (the extra height is exaggerated).'
          }
        },
        options: [
          { text: { vi: 'Thép nóng lên nên nở dài ra', en: 'The steel warmed and got longer' } },
          { text: { vi: 'Thép mềm ra nên bị kéo dài', en: 'The steel softened and stretched' } },
          { text: { vi: 'Nền đất nở ra, đẩy tháp lên', en: 'The ground swelled and lifted it' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Thép nở ra khi nóng lên và co lại khi lạnh đi. Nóng thêm 30\u00a0°C, mỗi mét thép chỉ dài thêm chưa tới nửa mi-li-mét, nhưng 200\u00a0m cộng lại thì được khoảng 7\u00a0cm.',
          en: 'Steel expands when warmed and contracts when cooled. Warmed by 30 °C, each meter of steel grows by less than half a millimeter, but over 200 m that adds up to about 7 cm.'
        }
      },
      explore: {
        intro: {
          vi: 'Có ba trò, mỗi trò 4 câu. Con đoán trước, rồi hình mới hiện kết quả. **Băng kép** là hai thanh kim loại khác nhau ghép chặt vào nhau.',
          en: 'There are three games with 4 cases each. Guess first, then the picture shows the result. A **bimetallic strip** is two different metals joined tightly together.'
        },
        widget: 'p8-thermal-expansion/expand-lab',
        tasks: [
          { id: 't-compare', text: { vi: 'Trò Hai thanh sắt: đoán đúng 3 câu xem thanh nào dài thêm nhiều hơn.', en: 'Two iron rods: get 3 cases right about which rod gains more length.' }, auto: true },
          { id: 't-bimetallic', text: { vi: 'Trò Băng kép: đoán đúng 3 câu xem hai thanh kim loại cong về phía nào hay vẫn thẳng.', en: 'Bimetallic strip: get 3 cases right about which way the metals bend, or whether they stay straight.' }, auto: true },
          { id: 't-water4c', text: { vi: 'Trò Nước: đoán đúng 3 câu xem nước nở ra, co lại và đặc nhất lúc nào.', en: 'Water: get 3 cases right about when water expands, contracts and is densest.' }, auto: true }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: { vi: 'Vì sao nóng lên thì nở ra', en: 'Why warm things expand' },
            items: [
              {
                text: { vi: 'Vật nóng lên, các hạt chuyển động mạnh hơn và trung bình cách nhau xa hơn. Hạt không to ra, nhưng vật nở ra.', en: 'When an object warms, its particles move more and sit farther apart on average. The particles do not grow, but the object expands.' },
                alt: { vi: 'Cùng 12 hạt to như nhau: lúc nguội xếp gần nhau, lúc nóng rung mạnh hơn và cách nhau xa hơn nên cả khối lớn hơn.', en: 'The same 12 particles of equal size: close together when cool; shaking more and farther apart when hot, so the whole block is larger.' },
                svg: picParticles
              },
              {
                text: { vi: 'Cùng 2\u00a0000\u00a0cm³, cùng nóng từ 20\u00a0°C lên 50\u00a0°C, nhưng thể tích các chất tăng thêm rất khác nhau.', en: 'The same 2,000 cm³, warmed from 20 °C to 50 °C, yet the volumes grow by very different amounts.' },
                alt: { vi: 'Biểu đồ độ tăng thể tích của 2\u00a0000\u00a0cm³ mỗi chất: đồng khoảng 3,1\u00a0cm³, rượu 65\u00a0cm³, sắt 2,1\u00a0cm³, khí (áp suất không đổi) 205\u00a0cm³, nhôm 4,1\u00a0cm³.', en: 'Chart of the volume gained by 2,000 cm³ of each: copper about 3.1 cm³, alcohol 65 cm³, iron 2.1 cm³, gas (constant pressure) 205 cm³, aluminum 4.1 cm³.' },
                svg: picChart
              }
            ]
          },
          {
            type: 'check',
            question: {
                        id: 'p8tx-chk1',
                        type: 'mcq',
                        kind: 'explain',
                        prompt: {
                          vi: 'Xem biểu đồ (cùng 2\u00a0000\u00a0cm³, nóng từ 20\u00a0°C lên 50\u00a0°C). Ba thể khí, lỏng, rắn xếp từ nở nhiều nhất đến ít nhất thế nào?',
                          en: 'Look at the chart (2,000 cm³ each, from 20 °C to 50 °C). How do gas, liquid and solid rank from most to least expansion?'
                        },
                        explain: {
                          vi: 'Trong biểu đồ, khí tăng khoảng 205\u00a0cm³, rượu 65\u00a0cm³, ba kim loại chỉ từ 2,1 đến 4,1\u00a0cm³. Với các chất này, khí nở nhiều nhất, rồi đến lỏng, rắn nở ít nhất.',
                          en: 'In the chart, gas gains about 205 cm³, alcohol 65 cm³ and the three metals only 2.1 to 4.1 cm³. For these substances gas expands most, then liquid, then solid.'
                        },
                        options: [
                          {
                            text: { vi: 'Chất khí nở nhiều nhất, rồi chất lỏng, chất rắn ít nhất', en: 'Gases expand most, then liquids, and solids the least' },
                            feedback: { vi: 'Cột khí khoảng 205\u00a0cm³, cột rượu 65\u00a0cm³, còn ba kim loại đều dưới 5\u00a0cm³.', en: 'The bars show about 205 cm³, then 65 cm³, while the three metals stay under 5 cm³.' },
                            correct: true
                          },
                          {
                            text: { vi: 'Chất rắn nở nhiều nhất, rồi đến chất lỏng và chất khí nở ít nhất', en: 'Solids expand the most, followed by liquids, and gases the least' },
                            feedback: { vi: 'Ngược rồi. Đồng, nhôm, sắt trong biểu đồ có cột ngắn nhất.', en: 'That is reversed. Copper, aluminum and iron have the shortest bars in the chart.' }
                          },
                          {
                            text: { vi: 'Cả ba thể rắn, lỏng và khí đều tăng thể tích như nhau', en: 'All three states expand by the exact same volume' },
                            feedback: { vi: 'Đọc lại biểu đồ: 205\u00a0cm³, 65\u00a0cm³ và dưới 5\u00a0cm³ chênh nhau rất nhiều.', en: 'Read the chart again: 205 cm³, 65 cm³ and under 5 cm³ are very different.' }
                          }
                        ]
                      }
          },
          {
            type: 'chain',
            title: { vi: 'Sự nở vì nhiệt quanh con', en: 'Thermal expansion around you' },
            items: [
              {
                text: { vi: 'Chất rắn nở ít vì hạt giữ nhau chặt. Hạt khí hầu như không hút nhau, nên khí nào cũng nở nhiều như nhau.', en: 'Solids expand little because their particles hold each other tightly. Gas particles hardly attract each other, so all gases expand a lot, and equally.' },
                alt: { vi: 'Chất rắn có 12 hạt xếp thành hàng, nối với nhau bằng các vạch chỉ lực hút; chất khí có 5 hạt ở xa nhau, không có vạch nối.', en: 'A solid with 12 particles in rows, linked by lines that stand for attraction; a gas with 5 particles far apart and no links.' },
                svg: picForces
              },
              {
                text: { vi: 'Khi nóng, thanh nở nhiều nằm ngoài, băng kép cong về phía thanh kia. Có loại bàn là nhờ vậy tự ngắt điện.', en: 'When heated, the metal that expands more lies outside, so the strip bends toward the other. This lets some irons switch themselves off.' },
                alt: { vi: 'Mạch điện của bàn là: lúc nguội băng kép thẳng, chạm tiếp điểm, dây nung có điện; lúc nóng băng kép cong xuống, rời tiếp điểm, mạch ngắt.', en: 'The circuit of an iron: when cool the strip is straight, touches the contact and the heater is on; when hot the strip bends down, leaves the contact and the circuit opens.' },
                svg: picIron
              },
              {
                text: { vi: 'Nở mà bị chặn thì sinh ra lực rất lớn, làm cong được cả đường sắt. Vì vậy mặt cầu có khe hở nhiệt.', en: 'If expansion is blocked, very large forces build up, enough to bend railway tracks. That is why bridge decks have expansion gaps.' },
                alt: { vi: 'Hai nhịp cầu cách nhau một khe hở nhỏ; mũi tên chỉ mặt cầu dài ra về phía khe.', en: 'Two bridge spans with a small gap between them; arrows show the deck growing toward the gap.' },
                svg: picBridge
              },
              {
                text: { vi: 'Nước từ 0\u00a0°C lên 4\u00a0°C lại co vào, đặc nhất ở 4\u00a0°C. Hồ sâu đóng băng, đáy vẫn gần 4\u00a0°C.', en: 'From 0 °C to 4 °C water contracts; it is densest at 4 °C. Under ice, the bottom of a deep lake stays near 4 °C.' },
                alt: { vi: 'Mặt cắt hồ sâu mùa đông: trên cùng là nước đá 0\u00a0°C, ở giữa là nước 1 đến 3\u00a0°C, đáy hồ 4\u00a0°C có cá.', en: 'Cross-section of a deep lake in winter: 0 °C ice on top, water at 1 to 3 °C in the middle and 4 °C at the bottom, with a fish.' },
                svg: picWater
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: {
              vi: '**Chất nào nóng lên cũng nở ra.** Sai. Nước từ 0\u00a0°C lên 4\u00a0°C lại co vào, khối lượng riêng tăng. Trên 4\u00a0°C nước mới nở ra.',
              en: '**Every substance expands when warmed.** Wrong. Water warmed from 0 °C to 4 °C contracts and its density rises. Only above 4 °C does it expand.'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: '**An toàn nhiệt:** Không đổ nước sôi lên thuỷ tinh lạnh, dễ vỡ và gây bỏng. Không đun chai, lon đậy kín. Việc nung nóng để người lớn làm.',
              en: '**Heat safety:** Never pour boiling water onto cold glass: it can shatter and scald you. Never heat a closed bottle or can. Leave heating to adults.'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: '**Ngăn đá:** Không bỏ chai thuỷ tinh đầy nước vào ngăn đá.',
              en: '**Freezer:** Never put a full glass bottle of water in the freezer.'
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: {
            vi: 'Tóm tắt: chất khí nở nhiều nhất, chất lỏng nở ít hơn khí, chất rắn nở ít nhất; riêng nước đặc nhất ở 4\u00a0°C.',
            en: 'Summary: gases expand most, liquids less than gases, solids least; water is densest at 4 °C.'
          }
        },
        keyPoints: [
          { text: { vi: 'Khí nở nhiều nhất (áp suất không đổi), rồi lỏng, rắn ít nhất.', en: 'Gases expand most (constant pressure), then liquids, solids least.' }, svg: picChart, alt: { vi: 'Biểu đồ độ tăng thể tích: cột của khí dài nhất, rồi đến rượu; cột của ba kim loại rất ngắn.', en: 'Volume-gain chart: gas has the longest bar, then alcohol; the bars of the three metals are very short.' } },
          { text: { vi: 'Băng kép khi hơ nóng cong về phía thanh nở ít hơn.', en: 'A heated bimetallic strip bends toward the less-expanding metal.' }, svg: picBimetallic, alt: { vi: 'Băng kép thẳng lúc nguội; khi hơ nóng, thanh nở nhiều nằm ngoài, thanh nở ít nằm trong.', en: 'A strip that is straight when cool; when heated, the metal that expands more lies outside and the other inside.' } },
          { text: { vi: 'Nước đặc nhất ở 4\u00a0°C; lạnh hơn hay nóng hơn đều nở ra.', en: 'Water is densest at 4 °C; colder or warmer, it takes up more space.' }, svg: picWater, alt: { vi: 'Hồ sâu mùa đông: nước đá 0\u00a0°C trên mặt, đáy hồ 4\u00a0°C.', en: 'A deep lake in winter: 0 °C ice on the surface, 4 °C at the bottom.' } },
          { text: { vi: 'Nở mà bị chặn thì sinh lực rất lớn, nên cần chừa chỗ.', en: 'Blocked expansion makes very large forces, so leave room for it.' }, svg: picBridge, alt: { vi: 'Hai nhịp cầu có khe hở nhiệt ở giữa.', en: 'Two bridge spans with an expansion gap between them.' } }
        ],
        links: [
          {
            lesson: 'p8-thermal-energy',
            note: {
              vi: 'Ở bài Năng lượng nhiệt và nội năng con đã biết vật càng nóng thì phân tử chuyển động càng nhanh. Khi đó chúng thường cách xa nhau hơn, nên vật nở ra.',
              en: 'In Thermal and Internal Energy you saw that molecules move faster in a hotter object. They then usually sit farther apart, so the object expands.'
            }
          },
          {
            lesson: 'p8-density',
            note: {
              vi: 'Ở bài Khối lượng riêng con đã biết D = m / V. Bài này cho thấy V thay đổi khi nhiệt độ thay đổi.',
              en: 'In Density you met D = m / V. This lesson shows that V changes when temperature changes.'
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p8tx-p1',
            type: 'mcq',
            kind: 'connect',
            prompt: {
              vi: 'Nối với bài Khối lượng riêng (D = m / V): thầy giáo nung nóng một quả cầu sắt đặc. So với lúc nguội, m, V và D của quả cầu thế nào?',
              en: 'Linking to Density (D = m / V): a teacher heats a solid iron ball. Compared with when it was cold, how do its m, V and D change?'
            },
            figure: {
              svg: picConnect,
              alt: {
                vi: 'Một quả cầu sắt đặc ở 20\u00a0°C, rồi được nung tới 300\u00a0°C.',
                en: 'A solid iron ball at 20 °C, then heated to 300 °C.'
              }
            },
            explain: {
              vi: 'Vật rắn nở ra khi nóng lên: thể tích tăng, khối lượng giữ nguyên, nên khối lượng riêng D = m / V giảm một chút.',
              en: 'A solid expands when heated: its volume rises and its mass stays the same, so its density D = m / V falls slightly.'
            },
            options: [
              {
                text: { vi: 'm không đổi, V tăng, D giảm', en: 'm unchanged, V up, D down' },
                feedback: { vi: 'Sắt nở ra nên V tăng, lượng sắt vẫn vậy. Cùng m chia cho V lớn hơn thì D nhỏ hơn.', en: 'The iron expands, so V rises while the amount of iron stays the same. The same m divided by a larger V gives a smaller D.' },
                correct: true
              },
              {
                text: { vi: 'm tăng, V tăng, D không đổi', en: 'm up, V up, D unchanged' },
                feedback: { vi: 'Nung nóng không thêm sắt vào quả cầu, nên m không tăng.', en: 'Heating adds no iron to the ball, so m does not rise.' }
              },
              {
                text: { vi: 'm không đổi, V tăng, D tăng', en: 'm unchanged, V up, D up' },
                feedback: { vi: 'D = m / V. Con giữ nguyên m rồi thử một V lớn hơn, xem D đổi thế nào.', en: 'D = m / V. Keep m the same, try a larger V and see how D changes.' }
              }
            ]
          },
          {
            id: 'p8tx-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Băng kép nhôm–đồng thẳng ở 20\u00a0°C; nhôm nở nhiều hơn đồng. Minh nói: "Nóng lên hay lạnh đi, nó đều cong về phía đồng." Câu nào chỉ đúng chỗ Minh sai?',
              en: 'An aluminum–copper strip is straight at 20 °C; aluminum expands more than copper. Minh says: "Hotter or colder, it always bends toward copper." Which statement shows the mistake?'
            },
            explain: {
              vi: 'Nhôm nở nhiều hơn khi nóng và cũng co nhiều hơn khi lạnh. Dưới 20\u00a0°C, thanh nhôm ngắn hơn nên băng kép cong về phía nhôm.',
              en: 'Aluminum expands more when heated and also contracts more when cooled. Below 20 °C the aluminum strip is shorter, so the strip bends toward aluminum.'
            },
            options: [
              {
                text: { vi: 'Khi lạnh đi, nó cong về phía nhôm', en: 'When cooled, it bends toward aluminum' },
                feedback: { vi: 'Lạnh đi thì nhôm co lại nhiều hơn nên ngắn hơn đồng. Thanh ngắn hơn nằm phía trong vòng cung.', en: 'When cooled, aluminum contracts more and ends up shorter than copper. The shorter strip is on the inside of the curve.' },
                correct: true
              },
              {
                text: { vi: 'Khi nóng lên, nó cong về phía nhôm', en: 'When heated, it bends toward aluminum' },
                feedback: { vi: 'Chỗ này Minh nói đúng. Nóng lên thì nhôm dài hơn, nằm phía ngoài, băng kép cong về phía đồng.', en: 'Minh is right here. When heated, aluminum is longer and lies outside, so the strip bends toward copper.' }
              },
              {
                text: { vi: 'Khi lạnh đi, nó vẫn giữ thẳng', en: 'When cooled, it stays straight' },
                feedback: { vi: 'Lạnh đi thì hai kim loại co lại khác nhau mà vẫn bị ghép chặt, nên băng kép phải cong.', en: 'When cooled, the two metals contract by different amounts while joined tightly, so the strip must bend.' }
              }
            ]
          },
          {
            id: 'p8tx-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Nếu đổ nước đầy tràn tới miệng một chai thuỷ tinh, vặn nắp chặt rồi đặt vào ngăn đá (tuyệt đối không tự thử ở nhà), điều gì có nguy cơ xảy ra?',
              en: 'What is likely to happen if a glass bottle is filled to the brim with water, capped tightly, and placed in a freezer (never try this at home)?'
            },
            explain: {
              vi: 'Khi đông đặc thành nước đá, thể tích nước tăng lên (đây là sự nở khi đông đặc, khác với nở vì nhiệt khi đun nóng); bị thành chai cản trở, lực rất lớn có thể làm nứt vỡ chai. Tuyệt đối không tự thử.',
              en: 'When freezing into ice, water increases in volume (expansion on freezing, distinct from thermal expansion on heating); confined by rigid glass, it can crack the bottle. Never try this at home.'
            },
            options: [
              {
                text: { vi: 'Chai có thể nứt vỡ', en: 'The bottle may crack' },
                feedback: { vi: 'Nước nở khi đông đặc (khác với nở vì nhiệt khi nóng lên), nên không bao giờ bỏ chai thuỷ tinh đầy nước vào ngăn đá.', en: 'Water expands upon freezing (distinct from thermal expansion), so never freeze a full sealed glass bottle.' },
                correct: true
              },
              {
                text: { vi: 'Mực nước tụt xuống', en: 'The water level drops' },
                feedback: { vi: 'Nước là ngoại lệ: khi đông đặc thành nước đá, thể tích nước tăng lên chứ không giảm.', en: 'Water is an exception: when freezing into ice, its volume increases rather than shrinking.' }
              },
              {
                text: { vi: 'Nước không đông được', en: 'The water cannot freeze' },
                feedback: { vi: 'Nhiệt vẫn truyền từ nước ra ngoài qua thành thuỷ tinh nên nước vẫn đóng băng và nở ra.', en: 'Heat still leaves through the glass wall, so the water freezes and expands.' }
              }
            ]
          },
          {
            id: 'p8tx-p4',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Ở áp suất không đổi, 900\u00a0cm³ không khí hay 900\u00a0cm³ oxygen nóng từ 27\u00a0°C lên 47\u00a0°C đều tăng 60\u00a0cm³. Trong cùng điều kiện, 1\u00a0800\u00a0cm³ nitrogen tăng khoảng bao nhiêu?',
              en: 'At constant pressure, 900 cm³ of air or 900 cm³ of oxygen warmed from 27 °C to 47 °C each gains 60 cm³. Under the same conditions, about how much does 1,800 cm³ of nitrogen gain?'
            },
            explain: {
              vi: 'Ở áp suất không đổi, các chất khí khác nhau nở vì nhiệt như nhau. 1\u00a0800\u00a0cm³ gấp đôi 900\u00a0cm³ nên phần tăng là 2 × 60 = 120\u00a0cm³.',
              en: 'At constant pressure different gases expand alike. 1,800 cm³ is twice 900 cm³, so the gain is 2 × 60 = 120 cm³.'
            },
            options: [
              {
                text: { vi: '120\u00a0cm³', en: '120 cm³' },
                feedback: { vi: 'Các khí khác nhau nở giống nhau. Thể tích ban đầu gấp đôi nên phần tăng cũng gấp đôi.', en: 'Different gases expand alike. With twice the starting volume, the gain is also twice as large.' },
                correct: true
              },
              {
                text: { vi: '60\u00a0cm³', en: '60 cm³' },
                feedback: { vi: '60\u00a0cm³ là phần tăng của 900\u00a0cm³ khí. Ở đây có 1\u00a0800\u00a0cm³.', en: '60 cm³ is the gain for 900 cm³ of gas. Here there are 1,800 cm³.' }
              },
              {
                text: { vi: '240\u00a0cm³', en: '240 cm³' },
                feedback: { vi: 'Chỉ thể tích ban đầu gấp đôi, còn nhiệt độ vẫn tăng như trước. Con đã nhân đôi hai lần.', en: 'Only the starting volume is doubled; the temperature rises as before. You doubled twice.' }
              }
            ]
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Vận dụng sự nở vì nhiệt vào việc lắp đường ray, mở nắp lọ bị kẹt và cuộc sống của cá trong hồ mùa đông.',
          en: 'Use thermal expansion to think about laying rails, opening a stuck jar and how fish live in a winter lake.'
        },
        questions: [
          {
            id: 'p8tx-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Hai đội lắp cùng một loại đường ray có mối nối. Đoạn A lắp hôm 10\u00a0°C, đoạn B lắp hôm 40\u00a0°C. Khe hở ở mối nối lúc lắp nên thế nào?',
              en: 'Two teams lay the same type of jointed track. Section A is laid on a 10 °C day, section B on a 40 °C day. How should the joint gaps be set on the day?'
            },
            explain: {
              vi: 'Khe hở là chỗ cho ray nở ra. Lắp lúc càng lạnh thì ray còn nở thêm càng nhiều, nên khe phải rộng hơn. Ống dẫn nước nóng dài cũng cần chỗ để nở, nên thường có đoạn uốn cong hình chữ U.',
              en: 'The gap is room for the rail to expand. The colder it is when laid, the more the rail will still expand, so the gap must be wider. Long hot-water pipes need room too, so they often have U-shaped bends.'
            },
            options: [
              {
                text: { vi: 'Đoạn A để khe rộng hơn', en: 'Wider gaps on section A' },
                feedback: { vi: 'Ray lắp lúc lạnh còn nở thêm nhiều khi trời nóng, nên cần chừa chỗ nhiều hơn.', en: 'Rails laid when cold still have a lot of expanding to do in hot weather, so they need more room.' },
                correct: true
              },
              {
                text: { vi: 'Đoạn B để khe rộng hơn', en: 'Wider gaps on section B' },
                feedback: { vi: 'Ray lắp hôm 40\u00a0°C đã nở ra khá nhiều rồi. Đến hôm nắng gắt, ray ấy còn nở thêm nhiều hay ít?', en: 'Rails laid at 40 °C have already expanded quite a lot. On a very hot day, how much more will they expand?' }
              },
              {
                text: { vi: 'Hai đoạn để khe bằng nhau', en: 'Equal gaps on both sections' },
                feedback: { vi: 'Hai đoạn lắp ở hai nhiệt độ khác nhau, nên đến hôm nắng gắt ray của chúng không nở thêm như nhau.', en: 'The sections were laid at different temperatures, so on a very hot day their rails do not expand by the same extra amount.' }
              }
            ]
          },
          {
            id: 'p8tx-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Một lọ mứt bằng thuỷ tinh đang lạnh có nắp kim loại vặn quá chặt không mở được. Cách xử lí nào vừa an toàn vừa đúng khoa học nhất?',
              en: 'A cold glass jam jar has a metal lid stuck too tight to open. Which method is both safe and scientifically sound?'
            },
            explain: {
              vi: 'Nhúng phần nắp kim loại vào nước ấm vài giây: kim loại nở vì nhiệt nhiều hơn thuỷ tinh nên nắp hơi rộng ra, dễ vặn mở; tuyệt đối không đổ nước sôi lên lọ thuỷ tinh lạnh vì dễ nứt vỡ gây bỏng.',
              en: 'Dipping the metal lid briefly in warm water expands metal more than glass, loosening the lid safely; never pour boiling water onto cold glass as it can shatter and scald.'
            },
            options: [
              {
                text: { vi: 'Ngâm phần nắp kim loại vào nước ấm vài giây rồi vặn mở', en: 'Dip the metal lid briefly in warm water, then twist open' },
                feedback: { vi: 'Nước ấm đủ làm nắp kim loại nở rộng hơn cổ lọ thuỷ tinh mà vẫn an toàn cho tay và lọ.', en: 'Warm water expands the metal lid more than the glass neck, and it is safe for hands and jar.' },
                correct: true
              },
              {
                text: { vi: 'Đổ trực tiếp nước sôi 100\u00a0°C lên toàn bộ lọ thuỷ tinh đang lạnh', en: 'Pour boiling 100 °C water straight over the entire cold glass jar' },
                feedback: { vi: 'Nguy hiểm! Nước sôi gặp thuỷ tinh lạnh làm mặt ngoài và mặt trong nở không đều, dễ nứt vỡ lọ và gây bỏng nặng.', en: 'Dangerous! Boiling water on cold glass causes uneven expansion that can shatter the jar and cause scalds.' }
              },
              {
                text: { vi: 'Cho cả lọ vào ngăn đá để nắp kim loại tự nở rộng ra', en: 'Put the jar in a freezer so the metal lid expands wide' },
                feedback: { vi: 'Lạnh đi thì kim loại co lại nhiều hơn thuỷ tinh, làm nắp càng bó chặt thêm vào cổ lọ.', en: 'Cooling contracts metal more than glass, gripping the jar neck even tighter.' }
              }
            ]
          },
          {
            id: 'p8tx-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Giả sử nước cứ lạnh là co lại cho tới 0\u00a0°C, và nước đá chìm. Mùa đông hồ sẽ đóng băng thế nào, và cá gặp khó khăn gì so với thực tế?',
              en: 'Suppose water kept contracting all the way down to 0 °C, and ice sank. How would a lake freeze in winter, and what trouble would fish face compared with real life?'
            },
            explain: {
              vi: 'Nhờ nước đặc nhất ở 4\u00a0°C và nước đá nổi, hồ sâu đóng băng từ mặt xuống. Nếu ngược lại, băng sẽ dày lên từ đáy.',
              en: 'Because water is densest at 4 °C and ice floats, a deep lake freezes from the surface down. If it were the other way round, ice would build up from the bottom.'
            },
            model: {
              vi: 'Khi đó nước càng lạnh càng đặc nên chìm xuống, đáy hồ lạnh tới 0\u00a0°C. Nước đá cũng chìm và dày dần từ đáy lên, cá mất chỗ nước lỏng để sống. Thực tế, nước đặc nhất ở 4\u00a0°C và nước đá nổi, nên mặt hồ đóng băng trước, còn nước gần đáy vẫn lỏng.',
              en: 'Then colder water would always be denser and sink, so the bottom would cool to 0 °C. Ice would sink too and build up from the bottom, leaving fish without liquid water. In reality water is densest at 4 °C and ice floats, so the surface freezes first while the water near the bottom stays liquid.'
            },
            points: [
              { vi: 'Nước lạnh nhất và nước đá ở đáy, hồ đóng băng từ dưới lên, cá mất chỗ sống', en: 'The coldest water and the ice are at the bottom, the lake freezes upward and fish lose their living space' },
              { vi: 'So với thực tế: nước đặc nhất ở 4\u00a0°C, nước đá nổi nên gần đáy vẫn là nước lỏng', en: 'Compared with reality: water is densest at 4 °C and ice floats, so it stays liquid near the bottom' }
            ]
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'p8tx-r1',
            front: { vi: 'Chất rắn, chất lỏng, chất khí thay đổi thể tích thế nào khi nóng lên và lạnh đi?', en: 'How do solids, liquids, and gases change volume when heated and cooled?' },
            back: { vi: 'Hầu hết nở ra khi nóng lên, co lại khi lạnh đi; ở cùng điều kiện, chất khí nở nhiều nhất, rồi đến chất lỏng, chất rắn ít nhất. Ngoại lệ: nước từ 0\u00a0°C đến 4\u00a0°C.', en: 'Most expand when heated and contract when cooled; under the same conditions gases expand most, then liquids, then solids. Exception: water from 0 °C to 4 °C.' }
          },
          {
            id: 'p8tx-r2',
            front: { vi: 'So sánh sự nở vì nhiệt của các chất khác nhau trong cùng một thể.', en: 'How do different substances in the same state compare in thermal expansion?' },
            back: { vi: 'Các chất rắn, chất lỏng khác nhau nở khác nhau; còn các chất khí khác nhau nở giống nhau khi áp suất không đổi.', en: 'Different solids and liquids expand differently, whereas different gases expand equally at constant pressure.' }
          },
          {
            id: 'p8tx-r3',
            front: { vi: 'Băng kép gồm hai kim loại ghép chặt cong về phía nào khi hơ nóng? Dùng để làm gì?', en: 'Which way does a heated bimetallic strip bend, and what is it used for?' },
            back: { vi: 'Cong về phía kim loại nở ít hơn; dùng làm công tắc đóng ngắt tự động (bàn là, báo cháy).', en: 'Toward the metal that expands less; used in automatic thermal switches (irons, alarms).' }
          },
          {
            id: 'p8tx-r4',
            front: { vi: 'Sự nở vì nhiệt của nước trong khoảng 0\u00a0°C đến 4\u00a0°C có gì đặc biệt?', en: 'What is special about water’s thermal expansion between 0 °C and 4 °C?' },
            back: { vi: 'Từ 0\u00a0°C đến 4\u00a0°C nước co lại (khối lượng riêng tăng) và đặc nhất (khối lượng riêng lớn nhất) ở 4\u00a0°C.', en: 'From 0 °C to 4 °C water contracts (density rises), becoming densest (maximum density) at 4 °C.' }
          },
          {
            id: 'p8tx-r5',
            front: { vi: 'Kể hai cách kỹ thuật phòng tránh tác hại của lực nở vì nhiệt.', en: 'Name two engineering designs that prevent damage from thermal expansion forces.' },
            back: { vi: 'Chừa khe hở chỗ nối thanh ray xe lửa và làm đoạn uốn cong trên đường ống dẫn nước nóng/khí.', en: 'Leaving expansion gaps between train rails and adding curved U-bends to hot pipes.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
