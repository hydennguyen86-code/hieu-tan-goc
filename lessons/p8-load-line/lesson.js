/* Lesson: p8-load-line — Vạch sơn bên mạn ghe: sao tới đó phải ngừng? /
 * The painted line on a boat: why stop loading there?
 * Bài mở rộng phần Lực đẩy Archimedes (KHTN 8).
 *
 * Kĩ năng đo:
 * - p8-vm-why: p8vm-c1 p8vm-p1 p8vm-p2 p8vm-p3 p8vm-a1
 * - p8-vm-act: p8vm-c2 p8vm-p4 p8vm-p5 p8vm-p6 p8vm-a2 p8vm-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; mục [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Luật Giao thông đường thuỷ nội địa (VBHN 56/VBHN-VPQH 2026), Điều 24 khoản 3:
 *   https://thuvienphapluat.vn/van-ban/Giao-thong-Van-tai/Van-ban-hop-nhat-56-VBHN-VPQH-2026-Luat-Giao-thong-duong-thuy-noi-dia-698684.aspx [trích]
 *   (vạch dấu mớn nước an toàn 250 mm × 25 mm, cách mép mạn 100 mm chở hàng, 200 mm chở người)
 * - NOAA Ocean Service — Plimsoll line (1876 UK Merchant Shipping Act):
 *   https://oceanservice.noaa.gov/facts/plimsoll-line.html [trích]
 * - OpenNAOE — Hydrostatics and Stability, Ch. 3 (seawater 1 025 vs freshwater 1 000 kg/m³):
 *   https://opennaoe.org/books/hydrostatics-stability/ch03/ [trích]
 * - THVL 24News (YouTube): https://www.youtube.com/watch?v=JUHkd389WqQ [xem, tiếng Việt]
 * - Beyond Reality Animated (YouTube): https://www.youtube.com/watch?v=HJMe8RlEDsA [xem, tiếng Anh]
 *
 * Quy ước số liệu: mọi số trong câu hỏi, bảng 4 ghe và Phòng thử (trừ số đo thật có nguồn ở trên) đều là giả sử;
 * vệt rong bám trên thân ghe ở Trò 2 là suy luận từ quan sát, chưa có nguồn riêng. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    AMBER = '#ea580c', LINE = '#334155', SLATE = '#64748b',
    HULL = '#92400e', HULL_ST = '#78350f',
    SAND = '#eab308', SAND_ST = '#a16207',
    FRESH = '#bae6fd', SEA = '#38bdf8', WATER_ST = '#0284c7';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (tấn|kg\/m³|kg|m³|m²|m|cm|mm|bao|viên|lần|câu)(?![a-zà-ỹ])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (tonnes?|kg\/m³|kg|m³|m²|m|cm|mm|bags?|marbles?|times?|sentences?)(?![a-z])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function rect(x, y, w, h0, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h0 + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + (extra || '') + '/>';
  }
  function path(d, stroke, sw, fill) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) + '"/>';
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 3.2); }

  function hull(x, y, w, h0, opts) {
    var o = opts || {};
    var tl = x, tr = x + w, bl = x + 14, br = x + w - 14, by = y + h0;
    var s = '<polygon points="' + tl + ',' + y + ' ' + tr + ',' + y + ' ' + br + ',' + by + ' ' + bl + ',' + by + '" fill="' + HULL + '" stroke="' + HULL_ST + '" stroke-width="2"/>';
    if (!o.noMark) s += rect(x + w / 2 - 14, y + 14, 28, 6, '#ffffff', INK, 1.3, 1.5);
    if (o.sand) s += '<polygon points="' + (x + 20) + ',' + y + ' ' + (x + w / 2) + ',' + (y - (o.sandH || 16)) + ' ' + (x + w - 20) + ',' + y + '" fill="' + SAND + '" stroke="' + SAND_ST + '" stroke-width="1.3"/>';
    if (o.bags) {
      s += rect(x + 20, y - 10, 24, 10, '#f5f5f4', SLATE, 1.1, 3);
      s += rect(x + 48, y - 10, 24, 10, '#f5f5f4', SLATE, 1.1, 3);
      s += rect(x + 76, y - 10, 24, 10, '#f5f5f4', SLATE, 1.1, 3);
    }
    if (o.leak) s += rect(bl + 4, by - 10, w - 36, 7, SEA, WATER_ST, 1, 1.5);
    return s;
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    rect(14, 72, 372, 54, FRESH, WATER_ST, 1.3, 6) +
    hull(110, 42, 180, 52, { sand: true, sandH: 18 }) +
    go(200, 8, 200, 22, AMBER, 3) +
    lab(200, 152, 'sao chạm vạch phải ngừng?', 'why stop at the painted mark?', RED, 22) +
    same(200, 198, '?', RED, 26),
    224
  );

  var figEqForce = card(
    rect(14, 78, 372, 50, FRESH, WATER_ST, 1.3, 6) +
    hull(114, 48, 172, 50, { sand: true, sandH: 14 }) +
    go(164, 12, 164, 42, RED, 3) +
    go(236, 122, 236, 92, GREEN, 3) +
    lab(100, 156, 'trọng lượng', 'weight', RED, 22) +
    lab(300, 156, 'lực đẩy', 'buoyancy', GREEN, 22),
    190
  );

  var figDeepLoad = card(
    rect(14, 76, 172, 52, FRESH, WATER_ST, 1.2, 6) +
    hull(34, 48, 132, 46, { sand: true, sandH: 10 }) +
    go(190, 74, 210, 74, BLUE, 3) +
    rect(214, 76, 172, 52, FRESH, WATER_ST, 1.2, 6) +
    hull(234, 58, 132, 46, { sand: true, sandH: 20 }) +
    lab(100, 156, 'ít hàng', 'light load', BLUE, 22) +
    lab(300, 156, 'thêm hàng', 'more load', AMBER, 22),
    190
  );

  var figHollow = card(
    rect(14, 78, 372, 50, FRESH, WATER_ST, 1.3, 6) +
    hull(104, 46, 192, 54, {}) +
    rect(122, 54, 156, 30, '#e2e8f0', SLATE, 1.3, 4) +
    lab(200, 156, 'thân rỗng chiếm nhiều nước', 'hollow hull displaces much', BLUE, 22),
    190
  );

  var figRealNum = card(
    lab(200, 26, 'Con số thật (2026)', 'Real numbers (2026)', INK, 22) +
    rect(10, 62, 380, 58, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 86, 'Vạch 250 × 25 mm', 'Mark 250 × 25 mm', BLUE, 22) +
    rect(10, 132, 380, 58, '#ffffff', AMBER, 1.8, 10) +
    lab(200, 154, 'Cách mép 100–200 mm', '100–200 mm below rim', AMBER, 22),
    208
  );

  var figSummary = card(
    rect(14, 62, 174, 48, FRESH, WATER_ST, 1.2, 6) +
    hull(36, 36, 130, 44, { sand: true, sandH: 12 }) +
    rect(212, 62, 174, 48, SEA, WATER_ST, 1.2, 6) +
    hull(234, 30, 130, 44, { sand: true, sandH: 12 }) +
    path('M200,122 V222', '#cbd5e1', 2) +
    lab(100, 148, 'nặng ngập sâu', 'heavier deeper', AMBER, 22) +
    lab(300, 148, 'chừa mạn cao', 'keep rim high', BLUE, 22) +
    lab(100, 198, 'thân rỗng nổi', 'hollow floats', WATER_ST, 22) +
    lab(300, 198, 'xem trên bờ', 'watch ashore', GREEN, 22),
    236
  );

  var figC1 = card(
    rect(14, 68, 372, 52, FRESH, WATER_ST, 1.3, 6) +
    hull(24, 40, 156, 44, { sand: true, sandH: 10 }) +
    hull(252, 30, 102, 64, { sand: true, sandH: 10 }) +
    lab(100, 142, 'rộng: 0,6 m', 'wide: 0.6 m', BLUE, 22) +
    lab(300, 142, 'hẹp: 1,0 m', 'narrow: 1.0 m', AMBER, 22) +
    lab(200, 194, 'cùng 12 tấn, sao khác?', 'both 12 t, why differ?', RED, 22),
    228
  );

  var figC2 = card(
    rect(14, 68, 372, 52, FRESH, WATER_ST, 1.3, 6) +
    hull(112, 38, 176, 52, { sand: true, sandH: 16 }) +
    lab(200, 142, 'cách kiểm chắc nhất?', 'most reliable check?', RED, 22) +
    lab(200, 194, 'nhìn ở đâu?', 'where to check?', SLATE, 22),
    228
  );

  var figP1 = card(
    rect(14, 68, 170, 52, FRESH, WATER_ST, 1.2, 6) +
    hull(36, 42, 126, 44, { sand: true, sandH: 10 }) +
    go(188, 68, 212, 68, INK, 2.8) +
    rect(216, 68, 170, 52, SEA, WATER_ST, 1.2, 6) +
    hull(238, 34, 126, 44, { sand: true, sandH: 10 }) +
    lab(99, 142, 'sông 1 000', 'river 1 000', BLUE, 22) +
    lab(301, 142, 'biển 1 025', 'sea 1 025', WATER_ST, 22) +
    lab(200, 194, 'sao vạch nhô lên?', 'why does mark rise?', RED, 22),
    228
  );

  var figP2 = card(
    rect(14, 68, 170, 34, FRESH, WATER_ST, 1.2, 6) +
    hull(40, 40, 118, 44, { sand: true, sandH: 10 }) +
    rect(216, 68, 170, 56, FRESH, WATER_ST, 1.2, 6) +
    hull(242, 40, 118, 44, { sand: true, sandH: 10 }) +
    lab(99, 142, 'sâu 3 m', '3 m deep', BLUE, 22) +
    lab(301, 142, 'sâu 15 m', '15 m deep', BLUE, 22) +
    lab(200, 194, 'bạn Lộc sai ở đâu?', 'where is Loc wrong?', RED, 22),
    228
  );

  var figP3 = card(
    rect(14, 72, 372, 48, FRESH, WATER_ST, 1.3, 6) +
    hull(112, 42, 176, 48, { sand: true, sandH: 14 }) +
    path('M152,10 L146,28 M186,8 L180,26 M218,10 L212,28 M250,8 L244,26', WATER_ST, 2.2) +
    lab(200, 142, 'mưa ngấm cát khô', 'rain soaks sand', BLUE, 22) +
    lab(200, 194, 'vạch sơn đổi sao?', 'how does mark move?', RED, 22),
    228
  );

  var figP4 = card(
    rect(10, 16, 380, 148, '#f8fafc', LINE, 1.6, 8) +
    lab(200, 54, '20 m × 5 m · 1 tấn/m³', '20 m × 5 m · 1 t/m³', INK, 22) +
    lab(200, 110, '0,5 m -> 1,4 m', '0.5 m -> 1.4 m', BLUE, 22) +
    lab(200, 194, 'đống cát mấy tấn?', 'how many tonnes?', RED, 22),
    236
  );

  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356], s = '';
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 68, 54, 62, '#dbeafe', BLUE, 2.4, 10) + same(cx, 108, String(i + 1), BLUE, 26);
      if (i < 4) s += go(cx + 30, 99, xs[i + 1] - 30, 99, LINE, 3.5);
    });
    return card(s, 176);
  })();

  var figP6 = (function () {
    var rows = [
      ['A', '12 cm', '9 cm'],
      ['B', '0 cm', '1 cm'],
      ['C', '8 cm', '2 cm'],
      ['D', '1 cm', '7 cm']
    ];
    var s = lab(56, 28, 'Ghe', 'Boat', SLATE, 22) +
      lab(182, 28, 'Vạch', 'Mark', SLATE, 22) +
      lab(316, 28, 'Chênh', 'Tilt', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 68;
      s += rect(16, y0, 368, 56, '#ffffff', '#94a3b8', 1.4, 8, ' class="trow" data-boat="' + r[0] + '"') +
        same(56, y0 + 24, r[0], INK, 22) +
        same(182, y0 + 24, r[1], INK, 22) +
        same(316, y0 + 24, r[2], INK, 22);
    });
    return card(s + lab(200, 352, '≥ 5 cm · ≤ 3 cm: ?', '≥ 5 cm · ≤ 3 cm: ?', RED, 22), 392);
  })();

  var figA1 = card(
    rect(14, 70, 372, 50, FRESH, WATER_ST, 1.3, 6) +
    hull(32, 36, 134, 48, { bags: true }) +
    hull(234, 46, 134, 48, { bags: true }) +
    lab(99, 142, 'trái: cũ', 'left: same', BLUE, 22) +
    lab(301, 142, 'phải: +6 cm', 'right: +6 cm', AMBER, 22) +
    lab(200, 194, 'nghi gì và kiểm sao?', 'suspect and check?', RED, 22),
    228
  );

  var figA2 = card(
    rect(26, 58, 348, 58, FRESH, WATER_ST, 1.3, 8) +
    rect(136, 26, 128, 60, '#e2e8f0', SLATE, 2, 4) +
    '<circle cx="172" cy="74" r="6" fill="' + BLUE + '"/>' +
    '<circle cx="200" cy="74" r="6" fill="' + BLUE + '"/>' +
    '<circle cx="228" cy="74" r="6" fill="' + BLUE + '"/>' +
    lab(200, 142, 'thêm từng viên bi', 'add marbles one by one', INK, 22) +
    lab(200, 194, 'thử sao công bằng?', 'how to test fairly?', RED, 22),
    228
  );

  var figA3 = card(
    rect(10, 18, 380, 132, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 56, 'Trời êm gió lặng,', 'Calm water today,', INK, 22) +
    lab(200, 104, 'quá vạch chút có sao đâu!', 'past the mark is fine!', INK, 22) +
    lab(200, 186, 'Con giải thích sao?', 'How do you reply?', '#334155', 22),
    224
  );

  var altHull = q('Thân ghe màu nâu trên mặt nước xanh có vạch sơn trắng bên mạn.', 'Brown boat hull on blue water with a white painted load mark on the side.');

  function mc(id, kind, prompt, options, explain, figure) {
    var o = {
      id: id, type: 'mcq', kind: kind, prompt: prompt,
      options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }),
      explain: explain
    };
    if (figure) o.figure = figure;
    return o;
  }

  /* ===== LESSON DATA ===== */
  KL.registerLesson({
    id: 'p8-load-line',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng Lực đẩy Archimedes: vì sao nước chạm vạch sơn bên mạn ghe là phải ngừng?',
      'Buoyancy extension: why must loading stop when water hits the hull line?'
    ),
    terms: [
      q('lực đẩy Archimedes', 'Archimedes buoyancy'),
      q('trọng lượng', 'weight'),
      q('thể tích phần chìm', 'submerged volume'),
      q('khối lượng riêng', 'density'),
      q('trọng lượng riêng', 'specific weight')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'THVL 24News', verified: '2026-12-31', title: q('15 sà lan chở quá vạch trên sông Tiền phải hạ tải', 'Fifteen overloaded barges on the Tien River made to unload (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=JUHkd389WqQ' },
      { kind: 'video', lang: 'en', source: 'Beyond Reality Animated', verified: '2026-12-31', title: q('Vạch lạ bên mạn tàu để làm gì? (tiếng Anh)', 'Why do ships have this strange line?'), url: 'https://www.youtube.com/watch?v=HJMe8RlEDsA' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Ngoài bến sông, ghe chở cát đang được máy múc đổ hàng vào khoang. Khoang vẫn còn trống khá nhiều, nhưng mặt nước đã dâng lên vừa chạm vạch sơn trắng ngắn nằm giữa mạn ghe. Người lái ghe liền phất tay ra hiệu ngừng múc.',
          'At the river dock, an excavator pours sand into a boat. Plenty of space remains in the hold, yet river water has risen right to a short white mark painted mid-hull. The skipper waves for loading to stop.'
        ),
        prompt: q('Khoang ghe còn chỗ mà sao nước vừa chạm vạch sơn trắng là phải ngừng chở?', 'The hold still has room, so why stop loading once water touches the white mark?'),
        figure: { svg: figHook, alt: q('Ghe chở cát có vạch trắng bên mạn gần mặt nước, hỏi sao chạm vạch phải ngừng.', 'Sand boat with white hull mark near water, asking why loading must stop at the line.') },
        options: [
          { text: q('Vì đống cát mà cao thêm nữa thì máy múc không còn với tới chỗ đổ', 'Because a taller sand pile would be out of reach of the digger scoop') },
          { text: q('Vì chất thêm thì ghe ngập sâu hơn, nước dễ tràn qua mép mạn', 'Because more cargo sinks the boat deeper and water can spill over the rim') },
          { text: q('Vì vạch sơn ngâm nước lâu sẽ tróc hết, lần sau không còn thấy để canh', 'Because paint left under water peels off, so next time nobody could see the mark') }
        ],
        answer: 1,
        reveal: q(
          'Vạch sơn báo giới hạn chở an toàn: chất thêm hàng làm ghe ngập sâu hơn, mất phần thành nhô lên nên nước rất dễ tràn vào khoang.',
          'The painted mark sets the safe load limit: adding cargo sinks the hull deeper, leaving too little wall above water to keep river water out.'
        )
      },

      explore: {
        intro: q(
          'Ghe mẫu giả sử: tổng 10 tấn trong nước ngọt, ngập 80 cm. Đoán trước kết quả rồi xem.',
          'Supposed baseline boat: 10 tonnes total in freshwater, 80 cm deep. Guess first, then see.'
        ),
        widget: 'p8-load-line/lab',
        tasks: [
          { id: 'p8vm-t1', auto: true, text: q('Mở Ghe ngập sâu hơn hay nổi cao hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does the boat sink deeper or float higher? Get 4 cases right on the first guess.') },
          { id: 'p8vm-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'p8vm-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: trong trò 1, hai ca nào mức ngập không đổi, và vì sao?', 'Answer, then tick: in game 1, which two cases leave the depth unchanged, and why?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao chất thêm hàng làm ghe ngập sâu hơn?', 'Why does extra cargo make a boat sit deeper?'),
            items: [
              { svg: figEqForce, alt: q('Ghe nổi yên với mũi tên đỏ trọng lượng xuống bằng mũi tên xanh lực đẩy lên.', 'Floating boat with red weight arrow down matching green buoyancy arrow up.'),
                text: q('Ghe nổi yên khi **lực đẩy Archimedes** hướng lên bằng đúng **trọng lượng** cả ghe và hàng.', 'A boat floats still when upward **Archimedes buoyancy** equals the **weight** of boat and cargo.') },
              { svg: figDeepLoad, alt: q('Ghe ít hàng nổi cao bên trái và ghe thêm hàng ngập sâu hơn bên phải.', 'Lightly loaded boat sitting higher left and heavier loaded boat sitting deeper right.'),
                text: q('Thêm hàng làm trọng lượng tăng, nên thân ghe hạ xuống để tăng **thể tích phần chìm**.', 'Adding cargo raises weight, so the hull sinks lower to increase its **submerged volume**.') },
              { svg: figDeepLoad, alt: altHull,
                text: q('Càng chìm sâu thì mép mạn càng gần mặt nước và phần thành nhô lên càng thấp.', 'Sitting deeper brings the top rim closer to the water and shrinks the wall above it.') },
              { svg: figEqForce, alt: altHull,
                text: q('Vạch sơn cố định bên mạn đánh dấu giới hạn chìm sâu nhất vẫn còn khoảng nhô an toàn.', 'The fixed side mark shows the deepest level that still leaves a safe wall above water.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Khoang còn trống là còn chở thêm được? Không: cát, đá, sắt rất nặng nên chưa đầy khoang đã chạm vạch.', 'Empty space in the hold means room for more? No: sand, gravel, or steel hit the mark long before filling up.') },
          {
            type: 'check',
            question: mc('p8vm-c1', 'explain',
              q('Giả sử hai ghe cùng nặng 12 tấn đậu trong nước ngọt: ghe đáy rộng ngập 0,6 m, ghe đáy hẹp ngập 1,0 m. Vì sao?',
                'Suppose two 12-tonne boats float in freshwater: the wide-bottom one sits 0.6 m deep, the narrow one 1.0 m deep. Why?'),
              [
                [q('Ghe đáy rộng nhận được lực đẩy từ nước lớn hơn nên không cần ngập sâu bằng ghe hẹp', 'The wide boat gets a stronger upward force from water than the narrow boat'),
                  q('Cả hai ghe đều nặng 12 tấn và nổi yên — lực đẩy nước đỡ mỗi ghe bằng nhau hay khác nhau?', 'Both boats weigh 12 tonnes at rest—is the upward buoyancy on each equal or different?')],
                [q('Cả hai cùng chiếm chỗ 12 tấn nước, nhưng đáy rộng ngập ít hơn đã đủ thể tích đó', 'Both displace 12 tonnes of water, and a wide base reaches that volume at less depth'),
                  q('Cùng thể tích phần chìm, đáy càng rộng thì chiều sâu ngập cần thiết càng nhỏ.', 'For equal submerged volume, a wider base needs less depth to displace that water.'), true],
                [q('Ghe đáy hẹp có thành cao hơn nên bị gió và không khí đè chìm sâu hơn ghe rộng', 'The narrow boat has taller sides so air presses it deeper down than the wide boat'),
                  q('Khí quyển tác dụng như nhau lên mặt nước, không tạo chênh lệch độ ngập 0,4 m như vậy.', 'Air pressure acts equally on the surface and does not create a 0.4 m draft gap.')],
                [q('Vỏ của ghe đáy hẹp luôn làm bằng gỗ nặng hơn gấp đôi so với vỏ của ghe đáy rộng', 'Narrow hulls are always built from wood twice as heavy as wide hulls'),
                  q('Đề đã cho tổng khối lượng cả hai ghe (tính luôn vỏ và hàng) đều là 12 tấn rồi.', 'The prompt states both boats already have the exact same 12-tonne total mass.')]
              ],
              q('Cả hai ghe đều nặng 12 tấn nên đều phải chiếm chỗ đúng 12 tấn nước ngọt (12 m³). Ghe đáy rộng có diện tích đáy lớn hơn nên chỉ cần ngập 0,6 m đã đủ thể tích đó, còn ghe hẹp phải ngập 1,0 m.',
                'Both 12-tonne boats must displace 12 tonnes (12 m³) of freshwater. The wider base reaches that volume at 0.6 m depth, whereas the narrower base must sit 1.0 m deep.'),
              { svg: figC1, alt: q('Hai ghe đều 12 tấn: ghe rộng ngập 0,6 m, ghe hẹp ngập 1,0 m, hỏi vì sao khác nhau.', 'Two 12-tonne boats: wide sits 0.6 m deep, narrow sits 1.0 m deep, asking why.') })
          },
          {
            type: 'chain',
            title: q('Vì sao ghe sắt nổi và vạch sơn có kích thước chuẩn?', 'Why do steel boats float and why is the mark standardised?'),
            items: [
              { svg: figHollow, alt: q('Thân ghe rỗng chứa không khí nên chiếm thể tích nước lớn.', 'Hollow boat hull enclosing air so it displaces a large water volume.'),
                text: q('Ghe sắt vẫn nổi vì thân rỗng bao lấy không khí, chiếm chỗ lượng nước lớn hơn sức nặng vỏ.', 'Steel boats float because their hollow hull traps air and displaces more water than the shell weighs.') },
              { svg: figHollow, alt: altHull,
                text: q('Hàng có **khối lượng riêng** lớn làm ghe nhanh chạm vạch dù khoang mới lót một lớp thấp.', 'Cargo with high **density** pushes the hull to the mark even while the hold looks nearly empty.') },
              { svg: figRealNum, alt: q('Con số thật 2026: vạch 250 × 25 mm, cách mép mạn 100–200 mm.', 'Real 2026 numbers: mark 250 × 25 mm, 100–200 mm below rim.'),
                text: q('Luật năm 2026 quy định vạch dài 250 mm, cao 25 mm, dưới mép mạn 100–200 mm.', '2026 inland-waterway rules set the mark at 250 by 25 mm, 100–200 mm below the rim.') },
              { svg: figRealNum, alt: altHull,
                text: q('Từ năm 1876 ở Anh đã có vạch Plimsoll giúp tàu biển không chở quá mức qua các vùng nước.', 'Since 1876 in the UK, the Plimsoll line has kept ocean ships from overloading across waters.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Ghe sắt nổi vì sắt làm nhẹ đi? Không: sắt nặng hơn nước nhiều lần, ghe nổi nhờ thân rỗng chiếm nhiều nước.', 'Do steel boats float because steel is light? No: steel is far denser than water; the hollow shape displaces lots of water.') },
          {
            type: 'check',
            question: mc('p8vm-c2', 'real-world',
              q('Giả sử muốn biết chắc một ghe cát có chở quá mức không, cách kiểm tra nào đáng tin nhất?',
                'Suppose you want to know for sure if a sand boat is overloaded. Which check is most reliable?'),
              [
                [q('Lúc nước lặng xem vạch sơn cả hai bên mạn còn nằm trên mặt nước không', 'In calm water check whether painted marks on both sides stay above water'),
                  q('Xem cả hai bên khi nước lặng tránh bị nhầm do sóng gợn hoặc ghe nghiêng lệch một phía.', 'Checking both sides in calm water avoids mistakes from ripples or a tilted hull.'), true],
                [q('Nhìn xem đống cát trong khoang đã cao bằng mép thành ghe chưa là biết ngay', 'Just check whether the sand pile inside has reached the top rim of the hold'),
                  q('Cát rất nặng — ghe có thể vượt mức an toàn từ trước khi cát đầy tới mép thành không?', 'Sand is dense—can a boat exceed its safe load before sand reaches the top rim?')],
                [q('Đếm xem máy múc đổ bao nhiêu gàu cát vì mọi ghe đều chở cùng số gàu', 'Count how many excavator scoops went in since every boat takes the same count'),
                  q('Mỗi ghe có cỡ khác nhau và cát khô, cát ướt nặng khác nhau — đếm gàu có chắc không?', 'Boats vary in size and wet sand is heavier than dry—can scoop counts be reliable?')],
                [q('Đứng từ xa nhìn riêng phần mũi ghe xem mũi có còn nhô cao lên mặt nước không', 'Look from afar only at the bow to see if it still sticks up above water'),
                  q('Nếu hàng dồn về phía lái thì mũi vẫn nhô cao trong khi giữa và lái đã ngập quá vạch.', 'If cargo piles toward the stern, the bow stays high while mid-hull sits past the mark.')]
              ],
              q('Cách chắc nhất là chờ lúc nước lặng rồi xem vạch sơn ở cả hai bên mạn có còn nằm trên mặt nước không, tránh nhầm do sóng hoặc ghe nghiêng một bên.',
                'The most reliable check is waiting for calm water and inspecting the painted marks on both sides, avoiding errors from waves or listing.'),
              { svg: figC2, alt: q('Ghe chở cát trên mặt nước lặng, hỏi cách kiểm tra chở quá tải chắc nhất.', 'Sand boat on calm water asking for the most reliable overload check.') })
          },
          { type: 'callout', kind: 'warning', text: q('Xem ghe từ trên bờ, xa mép bến và có người lớn; không leo ghe hàng, không đứng gần gàu múc; đi đò mặc áo phao, ngồi yên.', 'Watch boats from shore, far from the edge with an adult; never climb cargo boats or stand near scoops; wear a life jacket and sit still on ferries.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: nặng thì ngập sâu, chừa mạn cao, thân rỗng nên nổi, xem từ trên bờ.', 'Summary of four points: heavier sits deeper, keep the rim high, a hollow hull floats, watch from shore.') },
        keyPoints: [
          { svg: figEqForce, alt: altHull,
            text: q('Ghe nổi yên khi lực đẩy bằng trọng lượng cả ghe và hàng.', 'A boat floats still when buoyancy equals boat plus cargo weight.') },
          { svg: figDeepLoad, alt: altHull,
            text: q('Thêm hàng làm ghe ngập sâu hơn để chiếm chỗ thêm nước.', 'Extra cargo sinks the hull deeper to displace more water.') },
          { svg: figHollow, alt: altHull,
            text: q('Vạch sơn chừa phần thành nhô trên nước để ngăn sóng tràn.', 'The load line keeps a wall margin above water to block waves.') },
          { svg: figRealNum, alt: altHull,
            text: q('Vạch sơn thật dài 250 mm, nằm dưới mép mạn 100–200 mm.', 'The real mark is 250 mm long, 100–200 mm below the rim.') }
        ],
        links: [
          { lesson: 'p8-buoyancy', note: q('Nối Lực đẩy Archimedes: lực đẩy bằng trọng lượng riêng chất lỏng nhân thể tích phần chìm.', 'Links to Archimedes buoyancy: buoyancy equals liquid specific weight times submerged volume.') },
          { lesson: 'p8-density', note: q('Nối Khối lượng riêng: cùng một khoang, hàng có khối lượng riêng lớn làm ghe chạm vạch sớm hơn.', 'Links to Density: in the same hold, denser cargo brings the boat to the mark sooner.') }
        ]
      },

      practice: {
        questions: [
          mc('p8vm-p1', 'connect',
            q('Nối Khối lượng riêng: giả sử sà lan giữ nguyên hàng chạy từ sông nước ngọt (1 000 kg/m³) ra biển (1 025 kg/m³) thì vạch nhô lên vài cm. Vì sao?',
              'Link to Density: suppose a loaded barge keeps its cargo moving from river (1 000 kg/m³) to sea (1 025 kg/m³) and its mark rises a few cm. Why?'),
            [
              [q('Sóng ngoài biển mạnh hơn nên nâng cả thân sà lan cao hẳn lên khỏi mặt nước', 'Stronger ocean waves push the whole barge higher out of the water surface'),
                q('Sóng làm sà lan dập dềnh lên xuống chứ có nâng mức nổi trung bình cố định lên không?', 'Waves bob the barge up and down—do they permanently raise its steady waterline?')],
              [q('Gió biển làm khô bớt hơi ẩm trên boong nên sà lan nhẹ đi thêm vài tấn', 'Sea wind dries moisture on deck so the barge loses several tonnes of weight'),
                q('Đề đã nêu rõ sà lan giữ nguyên tải và không bỏ hàng, không mất đi vài tấn.', 'The prompt states the barge keeps the exact same load without losing tonnes.')],
              [q('Nước biển đặc hơn nước sông nên cần ngập ít thể tích hơn vẫn đủ nâng sà lan', 'Seawater is denser than river water, so less submerged volume still lifts it'),
                q('Mỗi mét khối nước biển nặng 1 025 kg (hơn 1 000 kg), nên chỉ cần chiếm ít nước hơn là đủ đỡ.', 'Each cubic metre of seawater weighs 1 025 kg vs 1 000 kg, so less volume supports the barge.'), true],
              [q('Đáy biển sâu hơn đáy sông nhiều lần nên tạo lực đẩy mạnh hơn từ dưới lên', 'The seabed is far deeper than the riverbed, pushing upward with greater force'),
                q('Lực đẩy Archimedes phụ thuộc độ sâu đáy biển hay khối lượng riêng của chất lỏng?', 'Does buoyancy depend on how deep the seabed is, or on liquid density?')]
            ],
            q('Nước biển có khối lượng riêng 1 025 kg/m³, lớn hơn nước sông 1 000 kg/m³. Vì mỗi mét khối nước biển nặng hơn, sà lan chỉ cần ngập thể tích nhỏ hơn một chút là đủ lực đẩy nâng nguyên tải hàng.',
              'Seawater has a density of 1 025 kg/m³ versus 1 000 kg/m³ for freshwater. Because each cubic metre is heavier, the barge needs slightly less submerged volume to support the same load.'),
            { svg: figP1, alt: q('Sà lan đi từ sông 1 000 sang biển 1 025 có vạch sơn nhô cao hơn, hỏi vì sao.', 'Barge moving from 1 000 river to 1 025 sea with higher mark, asking why.') }),
          mc('p8vm-p2', 'find-error',
            q('Bạn Lộc nói: "Ghe ngập quá vạch là tại sông cạn; kéo ra khúc sâu mười mấy mét nước nhiều sẽ đỡ ghe nổi cao lên." Bạn Lộc sai ở đâu?',
              'Loc says: "The boat sits past the mark because the river is shallow; towing it to deep water will lift it higher." Where is Loc wrong?'),
            [
              [q('Khúc sông sâu nước chảy nhanh hơn nên kéo thân ghe chìm xuống thấp hơn nữa', 'Deeper river stretches flow faster and pull the boat hull down even lower'),
                q('Chỗ sai gốc của bạn Lộc là hiểu nhầm yếu tố nào quyết định lực đẩy Archimedes?', 'What is Loc’s root misconception about what sets Archimedes buoyancy?')],
              [q('Ghe chở cát chỉ nổi cao khi chạy nhanh, còn đậu yên thì ở đâu cũng ngập sâu', 'Sand boats only float higher when moving fast; at rest they always sit deep'),
                q('Ở nước yên, ghe chở đúng tải vẫn nổi trên vạch bình thường — bạn Lộc nhầm về độ sâu sông.', 'A properly loaded boat floats above its mark at rest—Loc’s mistake is about river depth.')],
              [q('Khúc sông sâu lạnh hơn khúc cạn nên nước co lại làm giảm sức đỡ dưới đáy ghe', 'Deeper water is colder so it shrinks and gives less support under the hull'),
                q('Nhiệt độ sông chênh rất ít, không phải lí do khiến lập luận của bạn Lộc sai.', 'Tiny river temperature shifts are not why Loc’s claim is wrong.')],
              [q('Độ sâu của sông không tăng lực đẩy; lực này tuỳ khối lượng riêng nước và phần chìm', 'River depth does not boost buoyancy; it depends on water density and submerged volume'),
                q('Miễn đáy ghe không chạm bùn, sông sâu 3 m hay 15 m đều cho lực đẩy như nhau.', 'Once the hull clears the riverbed, 3 m or 15 m of water gives the exact same buoyancy.'), true]
            ],
            q('Lực đẩy Archimedes phụ thuộc vào khối lượng riêng (trọng lượng riêng) của nước và thể tích phần chìm của ghe, không phụ thuộc sông sâu 3 m hay 15 m.',
              'Archimedes buoyancy depends on the water’s density (specific weight) and the boat’s submerged volume, not on whether the river is 3 m or 15 m deep.'),
            { svg: figP2, alt: q('Cùng một ghe ở khúc sông sâu 3 m và khúc sông sâu 15 m, hỏi bạn Lộc sai ở đâu.', 'Same boat in 3 m deep and 15 m deep river stretches, asking where Loc is wrong.') }),
          mc('p8vm-p3', 'what-if',
            q('Giả sử ghe cát khô múc đúng tới vạch sơn rồi gặp mưa lớn không che bạt, nước ngấm hết vào đống cát. Vạch sơn sẽ ra sao?',
              'Suppose a dry-sand boat is loaded right to its mark and heavy rain soaks into the uncovered sand. What happens to the mark?'),
            [
              [q('Vạch sơn chìm dưới mặt nước vì nước mưa ngấm vào cát làm ghe nặng thêm', 'The mark drops below water because soaked rainwater makes the boat heavier'),
                q('Nước mưa giữ lại trong đống cát cộng thẳng vào trọng lượng ghe khiến thân ghe ngập thêm.', 'Rainwater trapped in the sand adds straight to total weight, sinking the hull deeper.'), true],
              [q('Vạch sơn giữ nguyên vì nước mưa ở trong cát chứ không chảy xuống đáy khoang', 'The mark stays put because rainwater stays in the sand instead of the bilge'),
                q('Dù nước nằm trong cát hay dưới đáy khoang thì nó có vẫn đang nằm trên chiếc ghe không?', 'Whether inside the sand or on the hull floor, is that rainwater still riding on the boat?')],
              [q('Vạch sơn nhô cao hơn vì mưa rơi xuống sông làm mực nước sông dâng lên theo', 'The mark rises higher because rain falling into the river raises river level'),
                q('Mực sông dâng lên nâng cả ghe đi cùng, chứ có làm thân ghe bớt chìm trong nước không?', 'A rising river lifts the whole boat together—does it reduce how deep the hull sits?')],
              [q('Vạch sơn không đổi vì nước mưa nhẹ hơn cát khô nên không kéo ghe xuống thêm', 'The mark does not move because rainwater is lighter than dry sand'),
                q('Nước mưa nhẹ hơn cát nhưng cộng thêm vào ghe thì tổng trọng lượng ghe tăng hay giữ nguyên?', 'Rainwater is less dense than sand, yet adding it still raises total boat weight—so what happens?')]
            ],
            q('Nước mưa ngấm vào cát làm tổng trọng lượng ghe tăng lên. Ghe phải chìm thêm để chiếm chỗ thêm nước, khiến vạch sơn tụt xuống dưới mặt nước.',
              'Rainwater absorbed by the sand increases total boat weight. The hull must sink deeper to displace more water, pulling the painted mark below the surface.'),
            { svg: figP3, alt: q('Ghe cát không che bạt gặp mưa lớn, hỏi vạch sơn đổi ra sao.', 'Uncovered sand boat in heavy rain, asking how the load mark changes.') }),
          {
            id: 'p8vm-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử sà lan hình hộp rộng 5 m, dài 20 m nổi trong nước ngọt (1 tấn/m³). Khi trống ngập 0,5 m; chở cát ngập 1,4 m. Đống cát nặng bao nhiêu tấn?',
              'Suppose a 5 m by 20 m box barge floats in freshwater (1 tonne/m³). Empty it sits 0.5 m deep; with sand 1.4 m deep. How many tonnes is the sand?'
            ),
            figure: { svg: figP4, alt: q('Khung ghi hộp 20 m nhân 5 m, nước 1 tấn/m³, trống 0,5 m chở cát 1,4 m, hỏi cát nặng mấy tấn.', 'Box showing 20 m by 5 m barge, 1 tonne/m³ water, 0.5 m empty to 1.4 m loaded, asking sand tonnes.') },
            answer: 90, tolerance: 0, unit: q('tấn', 'tonnes'),
            commonErrors: [
              { value: 140, feedback: q('Con đang dùng cả mức ngập 1,4 m — số đó gồm luôn cả thân sà lan trống; con cần trừ đi mức nào?', 'You used the full 1.4 m depth, which includes the empty barge—which depth must you subtract?') },
              { value: 50, feedback: q('Con đang tính theo mức 0,5 m khi trống — đó là khối lượng vỏ sà lan, chưa phải phần cát thêm vào?', 'You used the 0.5 m empty depth—that gives the empty barge mass, not the added sand?') },
              { value: 190, feedback: q('Con cộng hai mức ngập lại rồi — muốn biết phần ngập tăng thêm do cát thì lấy hai mức cộng hay trừ?', 'You added both depths—to find the extra depth caused by sand, should you add or subtract?') }
            ],
            wrongFeedback: q('Con tính hai bước: chở cát làm sà lan ngập thêm mấy mét, và phần ngập thêm đó chiếm bao nhiêu mét khối nước?', 'Two steps: how many metres deeper does the sand push the barge, and how many cubic metres of water does that extra part displace?'),
            hint: q('Phần nước chiếm thêm là một khối hộp: đáy của nó dài, rộng bao nhiêu, và nó cao bao nhiêu?', 'The extra water displaced is a box: how long and wide is its base, and how tall is it?'),
            explain: q('Phần ngập tăng thêm: 1,4 − 0,5 = 0,9 m. Thể tích nước chiếm thêm: 20 × 5 × 0,9 = 90 m³. Với nước ngọt 1 tấn/m³, đống cát nặng 90 tấn.',
              'Extra depth: 1.4 − 0.5 = 0.9 m. Extra displaced volume: 20 × 5 × 0.9 = 90 m³. At 1 tonne/m³, the sand weighs 90 tonnes.')
          },
          {
            id: 'p8vm-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 bước diễn ra từ lúc một gàu cát rơi vào khoang ghe đang nổi yên.',
              'Order the 5 steps from when a scoop of sand lands in a floating boat until it settles.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm bước.', 'Five empty numbered boxes 1 to 5 joined by arrows for ordering five steps.') },
            items: [
              { text: q('Gàu cát rơi vào khoang làm ghe có thêm hàng', 'A scoop of sand lands in the hold, adding cargo') },
              { text: q('Ghe và hàng nặng hơn lực đẩy ở mức ngập cũ', 'Boat and cargo weigh more than buoyancy at the old depth') },
              { text: q('Thân ghe hạ xuống để chiếm chỗ thêm nước', 'The hull sinks lower and displaces more water') },
              { text: q('Lực đẩy hướng lên của nước lớn dần theo phần chìm', 'Upward buoyancy grows as the submerged part increases') },
              { text: q('Ghe đứng yên trở lại ở mức ngập mới sâu hơn', 'The boat settles at a deeper floating level') }
            ],
            wrongFeedback: q('Chưa đúng thứ tự. Với mỗi bước, con hỏi: phải có việc gì xảy ra trước thì mới có việc này?', 'Not in order yet. For each step, ask: what must happen first before this can happen?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Gàu cát rơi vào -> trọng lượng lớn hơn lực đẩy cũ -> ghe hạ xuống chiếm thêm nước -> lực đẩy lớn dần -> ghe đứng lại ở mức ngập mới.',
              'Sand lands -> weight exceeds old buoyancy -> hull sinks to displace more water -> buoyancy rises -> boat settles deeper.')
          },
          mc('p8vm-p6', 'real-world',
            q('Bảng bốn ghe giả sử, vạch cao từ 0 tới 12 cm so với mặt nước. Ghe được rời bến khi vạch cao ít nhất 5 cm và hai mạn chênh không quá 3 cm. Chọn ghe nào?', 'Table of four supposed boats, marks 0 to 12 cm above water. A boat may leave when its mark is at least 5 cm up and its sides differ by at most 3 cm. Which one?'),
            [
              [q('Ghe A, vì vạch sơn còn cao tới 12 cm trên mặt nước', 'Boat A, because its mark sits a full 12 cm above water'),
                q('Ghe A đạt độ cao vạch (12 cm), nhưng chênh hai mạn 9 cm có ≤ 3 cm không?', 'Boat A passes mark height (12 cm), yet is a 9 cm tilt ≤ 3 cm?')],
              [q('Ghe B, vì hai mạn chỉ chênh nhau 1 cm nên rất cân', 'Boat B, because its two sides differ by only 1 cm'),
                q('Ghe B rất cân (1 cm), nhưng vạch sơn đang ở 0 cm có đạt ≥ 5 cm không?', 'Boat B is level (1 cm), yet does a 0 cm mark meet ≥ 5 cm?')],
              [q('Ghe C, vì vạch cao 8 cm và chênh hai mạn chỉ 2 cm', 'Boat C, because its mark is 8 cm and tilt is 2 cm'),
                q('Ghe C đạt đồng thời cả hai mức: 8 cm (≥ 5 cm) và chênh 2 cm (≤ 3 cm).', 'Boat C passes both rules at once: 8 cm (≥ 5 cm) and 2 cm tilt (≤ 3 cm).'), true],
              [q('Ghe D, vì vạch sơn vẫn còn nhô trên mặt nước 1 cm', 'Boat D, because its mark still sits 1 cm above water'),
                q('So cả 1 cm lẫn chênh 7 cm của ghe D với hai quy định xem có đạt mức nào không?', 'Check both 1 cm and 7 cm tilt for Boat D—does it meet either rule?')]
            ],
            q('Chỉ Ghe C đạt cả hai điều kiện: vạch cao 8 cm (≥ 5 cm) và chênh hai mạn 2 cm (≤ 3 cm). Ghe A nghiêng 9 cm, B chạm nước 0 cm, D không đạt cả hai.',
              'Only Boat C meets both rules: 8 cm mark (≥ 5 cm) and 2 cm side difference (≤ 3 cm). A tilts 9 cm, B sits at 0 cm, and D fails both.'),
            { svg: figP6, alt: q('Bảng bốn ghe giả sử: A 12 và 9; B 0 và 1; C 8 và 2; D 1 và 7 cm.', 'Table of four supposed boats: A 12 & 9; B 0 & 1; C 8 & 2; D 1 & 7 cm.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử ở bến sông và ở nhà: hai ghe gạo đậu qua đêm, thử nghiệm hộp nhựa với viên bi và lời em nhỏ muốn chở quá vạch.',
          'Three supposed cases at the dock and home: two rice boats moored overnight, a plastic-box marble test, and a sibling wanting to overload.'
        ),
        questions: [
          mc('p8vm-a1', 'real-world',
            q('Giả sử hai ghe giống nhau chở 100 bao gạo khô đậu từ tối; sáng ra ghe phải ngập sâu thêm 6 cm dù bao trên mặt khô. Nghi gì, làm gì trước?',
              'Suppose two identical boats with 100 dry rice bags moor overnight; by morning the right sits 6 cm deeper while top bags are dry. Suspect and do first?'),
            [
              [q('Nghi nước sông chỗ ghe phải loãng đi qua đêm; kéo ghe sang bến khác đậu thử', 'Suspect water near the right boat thinned overnight; move it to another spot'),
                q('Hai ghe đậu cạnh nhau trên cùng dòng sông thì khối lượng riêng nước có khác nhiều thế không?', 'Two boats side by side share the same river—could water density differ that much?')],
              [q('Nghi nước rỉ đáy khoang; người lớn dở sạp xem, bơm ra rồi đo lại mức ngập', 'Suspect hull seepage; adults lift boards, pump water out, and recheck draft'),
                q('Nước rỉ dưới sạp làm ghe nặng thêm dù bao trên mặt khô; bơm ra và theo dõi sẽ kiểm chứng ngay.', 'Seepage under floorboards adds weight below dry bags; pumping and rechecking tests this directly.'), true],
              [q('Nghi có người xếp thêm gạo lúc nửa đêm; chỉ cần đếm lại số bao trên mặt khoang', 'Suspect extra bags were added at night; just recount the top layer of bags'),
                q('Nếu chỉ đếm bao trên mặt mà bỏ qua đáy khoang thì có phát hiện kịp nước đang rỉ vào không?', 'Counting only top bags risks missing water quietly seeping into the hull bottom.')],
              [q('Không cần làm gì vì trưa nắng lên nước bốc hơi sẽ làm ghe tự nổi lại mức cũ', 'Do nothing because midday sun will evaporate water and float the boat back up'),
                q('Nước rỉ dưới sạp không thể bay hơi nhanh dưới nắng, chờ đợi sẽ làm ghe ngập nguy hiểm.', 'Water trapped under floorboards will not dry fast, and waiting risks sinking.')]
            ],
            q('Nghi nước rỉ vào đáy khoang dưới sạp làm ghe nặng thêm dù lớp bao trên cùng vẫn khô. Cần nhờ người lớn dở sạp xem, bơm nước ra rồi đo lại mức ngập và canh xem có xuống nữa không.',
              'Suspect water leaking into the bottom under the floorboards while top bags stay dry. Have adults lift floorboards, pump it out, remeasure draft, and watch whether it sinks again.'),
            { svg: figA1, alt: q('Hai ghe chở gạo đậu cạnh nhau, sáng ra ghe phải ngập sâu thêm 6 cm, hỏi nghi gì làm gì.', 'Two rice boats side by side, right one 6 cm deeper by morning, asking what to suspect and do.') }),
          mc('p8vm-a2', 'real-world',
            q('Giả sử con muốn thử xem mỗi viên bi thêm vào có làm hộp nhựa ngập thêm đều nhau không. Cách thử nào ít sai nhất?',
              'Suppose you want to test whether each added marble sinks a plastic box by equal steps. Which test has least error?'),
            [
              [q('Dùng hộp miệng loe rộng, thả bi nhiều cỡ vào một góc và đọc ngay khi nước rung', 'Use a flared box, drop mixed-size marbles in one corner, and read while rippling'),
                q('Hộp miệng loe, bi khác cỡ, nghiêng một góc và nước còn rung đều làm sai phép đo từng bước.', 'Flared walls, mixed marbles, tilting, and ripples all distort every depth step.')],
              [q('Đổi sang hộp nhựa mới sau mỗi viên bi để khỏi mất công lau khô thành hộp đo', 'Switch to a new plastic box after each marble to avoid wiping the wet side wall'),
                q('Đổi hộp sẽ làm đổi diện tích đáy — khi đó các mức ngập thêm có còn so được với nhau không?', 'Switching boxes changes base area—can you still compare depth steps fairly?')],
              [q('Đổ cả nắm 10 viên bi vào một lượt rồi lấy độ ngập chia 10 khỏi đo từng viên', 'Pour a handful of 10 marbles at once and divide total depth by 10 without steps'),
                q('Lấy trung bình cả 10 viên có kiểm chứng được từng viên thêm vào ngập đều nhau không?', 'Averaging 10 at once cannot verify whether each single marble gave an equal step.')],
              [q('Cùng hộp thành đứng, bi đều nhau, rải đều, chờ nước lặng đo hai bên, lặp vài lần', 'Same straight box, equal marbles spread evenly, calm water, read both sides, repeat'),
                q('Giữ diện tích đáy không đổi, rải đều khỏi nghiêng, chờ nước lặng đo hai bên và lặp lại sẽ ít sai nhất.', 'Constant base area, even spread, calm water, both-side readings, and repeats minimise error.'), true]
            ],
            q('Dùng cùng hộp nhựa thành đứng và các viên bi giống nhau, rải đều khỏi nghiêng, chờ nước lặng mới đo ở hai bên thành và làm lại vài lần để giảm sai số.',
              'Use the same straight-walled box and identical marbles, spread evenly to avoid tilt, wait for calm water to measure both sides, and repeat several times.'),
            { svg: figA2, alt: q('Hộp nhựa nổi trong thau có mấy viên bi bên trong, hỏi thử sao cho công bằng.', 'Plastic box floating in a basin with some marbles inside, asking how to test fairly.') }),
          {
            id: 'p8vm-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Em nhỏ nói: "Trời êm gió lặng, chở quá vạch sơn chút xíu có sao đâu!" Con giải thích cho em sao?',
              'A younger child says: "It is calm with no wind—loading a bit past the mark is fine!" How do you explain?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi lời em nhỏ nói chở quá vạch chút không sao, hỏi con giải thích sao.', 'Neutral frame quoting a child saying going past the mark is fine, asking how you reply.') },
            points: [
              q('Tàu khác chạy ngang vẫn tạo sóng, và mưa bất chợt làm hàng nặng thêm.', 'Passing boats still make waves, and sudden rain makes cargo heavier.'),
              q('Vượt vạch làm mất phần thành nhô lên nên nước rất dễ tràn vào khoang.', 'Passing the mark shrinks the wall above water so water spills in fast.'),
              q('Cần ngừng chất hàng, chia làm hai chuyến và để người lớn quyết định.', 'Stop loading, split into two trips, and let adults make the safety call.')
            ],
            model: q(
              'Trời êm lúc này thôi em ơi, tàu khác chạy qua vẫn tạo sóng lớn và mưa đột ngột còn làm hàng nặng thêm. Chở quá vạch là mất phần thành nhô lên, nước rất dễ tràn vào khoang. Tốt nhất là ngừng múc, chia hai chuyến và nhờ người lớn quyết cho an toàn.',
              'It is calm only for now—passing boats still send waves and sudden rain adds weight. Loading past the mark removes the safety wall so water spills in fast. It is best to stop loading, split into two trips, and let adults decide safely.'
            ),
            explain: q('Câu trả lời tốt nêu được: tàu chạy qua tạo sóng và mưa làm nặng thêm; mất phần nhô lên nước tràn rất mau; nên chia hai chuyến và nhờ người lớn quyết.',
              'A strong reply notes passing wakes and rain adding weight, losing the rim margin so water floods fast, and splitting into two trips under adult judgment.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà (cùng người lớn): thả hộp nhựa thành đứng vào thau nước, dán băng keo cách mép 2 cm; thêm từng viên bi tới khi nước chạm vạch rồi đếm số viên; xếp bi dồn một bên làm lại; viết 2 câu thấy gì và vì sao; xong đổ hết nước trong thau đi.',
          'At-home task (with an adult): float a straight-walled plastic box in a basin and tape a mark 2 cm below the rim; add identical marbles until water hits the mark and count; repeat with marbles piled on one side; write 2 sentences on what you saw and why; empty the basin afterwards.'
        )
      },

      review: {
        cards: [
          { id: 'p8vm-r1', front: q('Khi ghe nổi yên, lực đẩy Archimedes bằng gì?', 'When a boat floats still, what does buoyancy equal?'),
            back: q('Bằng đúng tổng trọng lượng của cả thân ghe lẫn toàn bộ hàng bên trong.', 'It equals the total weight of the hull plus all cargo inside.') },
          { id: 'p8vm-r2', front: q('Vì sao chất thêm hàng làm ghe ngập sâu hơn?', 'Why does extra cargo make a boat sink deeper?'),
            back: q('Trọng lượng tăng nên ghe phải chìm thêm để tăng thể tích phần chìm và lực đẩy.', 'Higher weight forces the hull deeper to raise submerged volume and buoyancy.') },
          { id: 'p8vm-r3', front: q('Vì sao vạch sơn không vẽ sát tận mép trên của mạn ghe?', 'Why is the load line not painted right at the top rim?'),
            back: q('Để chừa khoảng thành nhô lên ngăn nước tràn vào khoang khi có sóng hay mưa.', 'To preserve wall height above water that blocks waves or rain from spilling in.') },
          { id: 'p8vm-r4', front: q('Sông sâu hơn có làm tăng lực đẩy Archimedes lên ghe không?', 'Does deeper river water increase Archimedes buoyancy on a boat?'),
            back: q('Không: lực đẩy chỉ tuỳ khối lượng riêng nước và thể tích phần chìm.', 'No: buoyancy depends only on water density and submerged volume.') },
          { id: 'p8vm-r5', front: q('Cùng tải hàng, sà lan ở nước biển nổi cao hay thấp hơn ở sông?', 'With the same load, does a barge sit higher or lower in seawater than in a river?'),
            back: q('Nổi cao hơn chút vì nước biển đặc hơn (1 025 so với 1 000 kg/m³).', 'Slightly higher because seawater is denser (1 025 vs 1 000 kg/m³).') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
