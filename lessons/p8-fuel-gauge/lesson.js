/* Lesson: p8-fuel-gauge — Kim xăng: bình kín mít, sao biết còn bao nhiêu? /
 * Fuel gauge: how does it see into a closed tank?
 * Bài mở rộng phần Mạch điện và Lực đẩy của chất lỏng (KHTN 8).
 *
 * Kĩ năng đo:
 * - p8-kx-why: p8kx-c1 p8kx-p1 p8kx-p2 p8kx-p3 p8kx-a1
 * - p8-kx-act: p8kx-c2 p8kx-p4 p8kx-p5 p8kx-p6 p8kx-a2 p8kx-a3
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31):
 * - HowStuffWorks, https://auto.howstuffworks.com/fuel-gauge.htm [đọc]:
 *   phao, cần, con trượt trên dải cản điện; đầy xăng thì dòng điện lớn hơn;
 *   nhiều ô tô còn chừng vài lít khi đèn báo gần hết xăng sáng.
 * - AA1Car, https://www.aa1car.com/library/fuel_gauge_diagnosis.htm [trích]:
 *   có hãng xe cho dòng điện mạnh khi đầy, có hãng làm ngược lại.
 * - Tiêu chuẩn EN 228, https://www.nord-control.com/assets/files/EN-228.pdf [trích]:
 *   khối lượng riêng của xăng ở 15 °C là 720–775 kg/m³ (1 lít khoảng 0,72–0,78 kg).
 * - Matiz Daewo, https://www.youtube.com/watch?v=vs239G1dCuU [đọc phụ đề, tiếng Việt]: cụm phao xăng thật của ô tô.
 * - TA Automotive technology, https://www.youtube.com/watch?v=kbjymgtGklI [đọc phụ đề, tiếng Anh]: phao, con trượt, dòng điện và kim xăng.
 *
 * Quy ước số liệu: số trong câu hỏi, bảng bốn cái phao và Phòng thử là giả sử, trừ số thật có nguồn. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#2563eb', GREEN = '#15803d',
    AMBER = '#ea580c', LINE = '#334155', SLATE = '#64748b', FUEL = '#fef08a';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (lít|km|kg|cm²|cm³|cm|m|g\/cm³|năm|lần|câu|vạch)(?![a-zà-ỹ])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (L|km|kg|cm²|cm³|cm|m|g\/cm³|years?|times?|sentences?|marks?)(?![a-z])/g, '$1\u00a0$2');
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
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.8) + '"' : '') + (extra || '') + '/>';
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || INK, w || 3); }
  function path(d, stroke, sw) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + (sw || 2) + '" stroke-linecap="round"/>';
  }

  function dial(cx, cy, r, angleDeg) {
    var rad = (angleDeg - 90) * Math.PI / 180;
    var nx = Math.round(cx + (r - 10) * Math.cos(rad));
    var ny = Math.round(cy + (r - 10) * Math.sin(rad));
    return '<path d="M' + (cx - r) + ',' + cy + ' A' + r + ',' + r + ' 0 0,1 ' + (cx + r) + ',' + cy + ' Z" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.2"/>' +
      '<line x1="' + cx + '" y1="' + cy + '" x2="' + nx + '" y2="' + ny + '" stroke="' + RED + '" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="4" fill="' + INK + '"/>' +
      same(cx - r + 10, cy + 22, 'E', RED, 22) +
      same(cx + r - 10, cy + 22, 'F', GREEN, 22);
  }

  function tankBox(x, y, w, h0, fuelFrac, floatFrac) {
    var fh = Math.round((h0 - 4) * fuelFrac);
    var fy = y + h0 - 2 - fh;
    var flY = y + h0 - 2 - Math.round((h0 - 4) * floatFrac);
    var pivX = x + w - 26, pivY = y + Math.round(h0 * 0.48);
    return rect(x, y, w, h0, '#ffffff', LINE, 3, 8) +
      rect(x + 2, fy, w - 4, fh, FUEL, null, 0, 0) +
      '<ellipse cx="' + (x + 36) + '" cy="' + flY + '" rx="16" ry="9" fill="#ffffff" stroke="' + SLATE + '" stroke-width="2"/>' +
      path('M' + (x + 52) + ',' + flY + ' L' + pivX + ',' + pivY, INK, 2.4) +
      path('M' + (pivX - 4) + ',' + (pivY - 14) + ' L' + (pivX + 6) + ',' + (pivY - 8) + ' L' + (pivX - 4) + ',' + (pivY - 2) + ' L' + (pivX + 6) + ',' + (pivY + 4) + ' L' + (pivX - 4) + ',' + (pivY + 10), AMBER, 2.2) +
      '<circle cx="' + pivX + '" cy="' + pivY + '" r="4" fill="' + RED + '"/>';
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    rect(20, 22, 152, 92, '#e2e8f0', LINE, 3, 10) +
    rect(78, 12, 36, 12, LINE, LINE, 1.4, 3) +
    same(96, 74, '?', RED, 34) +
    dial(298, 92, 54, -46) +
    lab(96, 146, 'bình kín mít', 'closed tank', SLATE, 22) +
    lab(298, 146, 'gần vạch E', 'near E', RED, 22) +
    lab(200, 198, 'sao kim biết còn bao nhiêu?', 'how does dial know fuel?', BLUE, 22),
    240
  );

  var figInside = card(
    tankBox(18, 22, 166, 98, 0.55, 0.55) +
    go(188, 68, 232, 68, BLUE, 3.2) +
    dial(310, 92, 54, 10) +
    lab(101, 146, 'phao · cần', 'float · arm', AMBER, 22) +
    lab(310, 146, 'dòng -> kim', 'flow -> dial', BLUE, 22) +
    lab(200, 198, 'xăng đổi -> dòng điện đổi', 'fuel shifts current', INK, 22),
    240
  );

  var figRealNum = card(
    lab(200, 26, 'Số thật có nguồn', 'Verified real numbers', INK, 22) +
    rect(10, 62, 380, 58, '#ffffff', AMBER, 1.8, 10) +
    lab(200, 86, '1 lít xăng: 0,72–0,78 kg', '1 L fuel: 0.72–0.78 kg', AMBER, 22) +
    rect(10, 132, 380, 58, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 154, 'Ô tô báo đèn: còn vài lít', 'Car warning light: a few L left', BLUE, 22),
    208
  );

  var figSummary = card(
    tankBox(18, 22, 166, 98, 0.65, 0.65) +
    go(188, 68, 232, 68, BLUE, 3.2) +
    dial(310, 92, 54, 24) +
    lab(101, 146, 'phao + trượt', 'float + slide', AMBER, 22) +
    lab(310, 146, 'mạch -> kim', 'loop -> dial', BLUE, 22) +
    lab(200, 198, '1 lít xăng ≈ 0,72–0,78 kg', '1 L fuel ≈ 0.72–0.78 kg', GREEN, 22),
    240
  );

  var figC1 = card(
    tankBox(18, 22, 166, 98, 0.96, 0.85) +
    go(188, 68, 232, 68, BLUE, 3) +
    dial(310, 92, 54, 58) +
    lab(200, 146, 'đầy bình · đi 20 km vẫn ở F', 'full · 20 km later still at F', INK, 22) +
    lab(200, 198, 'vì sao kim đứng yên lâu?', 'why does needle stay at F?', RED, 22),
    240
  );

  var figC2 = card(
    rect(26, 28, 64, 86, '#ffffff', LINE, 2, 6) +
    rect(28, 52, 60, 60, FUEL, null, 0, 0) +
    go(96, 70, 134, 70, AMBER, 3) +
    tankBox(140, 22, 126, 92, 0.45, 0.45) +
    dial(328, 88, 46, 0) +
    lab(200, 146, 'kiểm xem kim chỉ đúng không', 'check if dial reads true', BLUE, 22) +
    lab(200, 198, 'cách kiểm nào chắc nhất?', 'which check is most reliable?', RED, 22),
    240
  );

  var figP1 = card(
    tankBox(18, 22, 166, 98, 0.5, 0.14) +
    go(188, 68, 232, 68, BLUE, 3) +
    dial(310, 92, 54, -56) +
    lab(200, 146, 'phao nứt · kim chỉ E', 'cracked float · dial E', INK, 22) +
    lab(200, 198, 'vì sao kim lại chỉ vạch E?', 'why does dial point to E?', RED, 22),
    240
  );

  var figP2 = card(
    rect(12, 18, 376, 122, '#ffffff', LINE, 1.8, 12) +
    lab(200, 56, 'Kim giữa thì chắc chắn', 'Halfway always means', INK, 22) +
    lab(200, 106, 'còn đúng nửa bình xăng!', 'exactly half the fuel!', BLUE, 22) +
    lab(200, 186, 'Bạn Hưng sai ở đâu?', 'Where is Hung wrong?', RED, 22),
    230
  );

  var figP3 = card(
    '<g transform="rotate(-14 138 66)">' +
    rect(48, 30, 176, 72, '#ffffff', LINE, 3, 8) +
    '<polygon points="50,48 222,91 222,100 50,100" fill="' + FUEL + '"/>' +
    '<ellipse cx="84" cy="56" rx="14" ry="8" transform="rotate(14 84 56)" fill="#ffffff" stroke="' + SLATE + '" stroke-width="2"/>' +
    '</g>' +
    dial(318, 90, 48, 18) +
    lab(200, 154, 'phao sau · leo dốc dài', 'rear float · uphill', INK, 22) +
    lab(200, 202, 'kim dễ đổi thế nào?', 'how does the dial shift?', RED, 22),
    244
  );

  var figP4 = card(
    rect(10, 14, 380, 168, '#f8fafc', LINE, 1.6, 8) +
    lab(200, 44, 'Bình hộp · đáy 500 cm²', 'Box tank · base 500 cm²', INK, 22) +
    lab(200, 92, 'Mực xăng: 8 cm -> 3 cm', 'Fuel drop: 8 cm -> 3 cm', AMBER, 22) +
    lab(200, 140, 'Xe tốn 2 lít cho 100 km', 'Bike uses 2 L per 100 km', BLUE, 22) +
    lab(200, 204, 'xe đã đi bao nhiêu km?', 'how many km ridden?', RED, 22),
    248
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
      ['A', '0,30', '0.30', '1'],
      ['B', '0,95', '0.95', '9'],
      ['C', '0,45', '0.45', '8'],
      ['D', '0,90', '0.90', '2']
    ];
    var s = lab(50, 28, 'Phao', 'Float', SLATE, 22) +
      lab(178, 28, 'D (g/cm³)', 'D (g/cm³)', SLATE, 22) +
      lab(314, 28, 'Bền (năm)', 'Life (yr)', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 68;
      s += rect(16, y0, 368, 58, '#ffffff', '#94a3b8', 1.4, 8, ' class="trow" data-float="' + r[0] + '"') +
        same(50, y0 + 24, r[0], INK, 22) +
        lab(178, y0 + 24, r[1], r[2], INK, 22) +
        same(314, y0 + 24, r[3], INK, 22);
    });
    return card(s + lab(200, 354, 'D ≤ 0,60 và bền ≥ 5 năm?', 'D ≤ 0.60 & ≥ 5 yr?', RED, 22), 398);
  })();

  var figA1 = card(
    dial(104, 92, 54, 0) +
    dial(296, 92, 54, 38) +
    lab(104, 146, 'trái: đứng im', 'left: stuck', RED, 22) +
    lab(296, 146, 'phải: tốt', 'right: ok', GREEN, 22) +
    lab(200, 198, 'nghi gì và kiểm sao?', 'suspect and test?', RED, 22),
    240
  );

  var figA2 = card(
    rect(24, 32, 160, 88, '#ffffff', LINE, 2, 8) +
    rect(26, 62, 156, 56, '#bae6fd', null, 0, 0) +
    rect(78, 48, 52, 22, '#ffffff', SLATE, 1.8, 4) +
    rect(216, 32, 160, 88, '#ffffff', LINE, 2, 8) +
    rect(218, 62, 156, 56, '#bae6fd', null, 0, 0) +
    rect(270, 56, 52, 22, '#d97706', LINE, 1.8, 4) +
    lab(104, 144, 'phao xốp', 'foam float', BLUE, 22) +
    lab(296, 144, 'phao gỗ', 'wood float', AMBER, 22) +
    lab(200, 198, 'so sao cho công bằng?', 'how to compare fairly?', RED, 22),
    240
  );

  var figA3 = card(
    rect(10, 18, 380, 126, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 56, 'Kim xăng hư rồi, mở nắp', 'Gauge is broken—open cap,', INK, 22) +
    lab(200, 106, 'rọi lửa coi còn bao nhiêu!', 'shine a flame inside!', INK, 22) +
    lab(200, 186, 'Con trả lời em nhỏ sao?', 'How do you reply?', '#334155', 22),
    230
  );

  var altInside = q('Mặt cắt bình xăng xám đậm chứa xăng vàng nhạt, phao trắng nổi gắn cần đen đẩy con trượt đỏ trên dải dây cam, mũi tên xanh chỉ dòng điện lên đồng hồ kim đỏ.', 'Cutaway dark grey fuel tank with pale yellow fuel, white float and black arm moving a red slider on an orange strip, blue current arrow to a red-needle dial.');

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
    id: 'p8-fuel-gauge',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng Mạch điện và Lực đẩy: bình xăng đóng kín, sao kim đồng hồ biết còn bao nhiêu?',
      'Circuits and buoyancy extension: the fuel tank is sealed shut, so how does the dash needle know how much is left?'
    ),
    terms: [
      q('lực đẩy của chất lỏng', 'buoyant force'),
      q('khối lượng riêng', 'density'),
      q('mạch kín', 'closed circuit'),
      q('mạch hở', 'open circuit'),
      q('dòng điện', 'electric current'),
      q('đòn bẩy', 'lever'),
      q('dải dây cản điện', 'resistive wire strip')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Matiz Daewo', verified: '2026-12-31', title: q('Cụm phao xăng thật trông ra sao', 'What a real fuel float unit looks like (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=vs239G1dCuU' },
      { kind: 'video', lang: 'en', source: 'TA Automotive technology', verified: '2026-12-31', title: q('Kim xăng hoạt động thế nào (tiếng Anh)', 'How fuel senders and fuel gauges work'), url: 'https://www.youtube.com/watch?v=kbjymgtGklI' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Ba chở con về ngoại, dọc đường con ngó mặt đồng hồ xe máy: cây kim xăng đã nhích gần tới vạch E. Bình xăng nằm dưới yên, nắp khoá kín mít không ai dòm vô được.',
          'Riding with Dad to Grandma’s, you glance at the bike’s dash: the fuel needle sits near E. The fuel tank is locked shut under the seat where nobody can peek in.'
        ),
        prompt: q(
          'Xăng ở dưới bình kín mít, kim ở trên đầu xe, sao kim biết còn bao nhiêu mà chỉ?',
          'The fuel is sealed under the seat and the needle is on the dash—how does it know how much is left?'
        ),
        figure: { svg: figHook, alt: q('Bình xăng đóng kín có dấu hỏi bên trái và mặt đồng hồ kim đỏ gần vạch E bên phải, hỏi sao kim biết còn bao nhiêu.', 'Closed fuel tank with question mark on left and dial near E on right, asking how the needle knows.') },
        options: [
          { text: q('Có một ống nhựa trong suốt dẫn xăng chảy thẳng lên mặt đồng hồ để đẩy cây kim quay lên xuống', 'A clear plastic tube carries liquid fuel straight up to the dashboard to push the needle up and down') },
          { text: q('Phao nổi trong bình đổi vị trí làm đổi dòng điện chạy trong dây lên mặt đồng hồ', 'A float in the tank shifts an electric current sent by wire to the dial') },
          { text: q('Mặt đồng hồ tự cân tổng khối lượng cả chiếc xe máy rồi trừ ra để đoán số lít xăng trong bình', 'The dashboard weighs the whole motorbike and subtracts the bike weight to guess how many liters remain') }
        ],
        answer: 1,
        reveal: q(
          'Trong bình có một cái phao nhẹ nổi trên mặt xăng. Khi mực xăng đổi, phao làm đổi dòng điện chạy qua dây dẫn lên đầu xe, và dòng điện ấy đẩy cây kim tới vạch tương ứng.',
          'Inside the tank sits a light float on the fuel surface. As fuel level changes, the float changes the electric current sent by wire to the dash, moving the needle.'
        )
      },

      explore: {
        intro: q(
          'Xe mẫu giả sử: bình 4 lít đang còn 2 lít, xe đứng thẳng trên đất bằng, chìa khoá đang mở, kim nằm giữa vạch. Đoán trước rồi xem.',
          'Supposed baseline bike: 4 L tank with 2 L left, standing level, key on, needle halfway. Guess first, then see.'
        ),
        widget: 'p8-fuel-gauge/lab',
        tasks: [
          { id: 'p8kx-t1', auto: true, text: q('Mở Kim chỉ cao hơn hay thấp hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does the needle read higher or lower? Get 4 cases right on the first guess.') },
          { id: 'p8kx-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'p8kx-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: từ mặt xăng dưới bình tới cây kim trên đầu xe, tín hiệu đi qua những bộ phận nào?', 'Answer for yourself, then tick: from the fuel surface to the needle on the dash, which parts does the signal pass through?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ phao nổi dưới bình tới cây kim trên đầu xe', 'From the float in the tank to the dash needle'),
            items: [
              { svg: figInside, alt: altInside,
                text: q('Trong bình có cái phao rất nhẹ, nhờ **lực đẩy của chất lỏng** mà luôn nổi trên mặt xăng.', 'Inside the tank, a light float stays on top of the fuel thanks to **buoyant force**.') },
              { svg: figInside, alt: altInside,
                text: q('Mực xăng lên thì phao lên, mực xăng xuống thì phao xuống theo mặt thoáng.', 'As the fuel level rises the float rises; as it drops the float drops with it.') },
              { svg: figInside, alt: altInside,
                text: q('Phao gắn vào cây cần như **đòn bẩy**; cần đẩy con trượt chạy trên **dải dây cản điện**.', 'The float sits on a **lever** arm that moves a slider along a **resistive wire strip**.') },
              { svg: figInside, alt: altInside,
                text: q('Con trượt đổi chỗ làm **dòng điện** trong **mạch kín** mạnh lên hay yếu đi, đẩy kim tới vạch hợp.', 'Moving the slider changes the **electric current** in the **closed circuit**, turning the needle.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Có sợi dây kéo thẳng từ phao lên kim? Không: chỉ có dòng điện chạy trong dây dẫn lên mặt đồng hồ.', 'Does a cable pull the needle straight from the float? No: only electric current travels up the wire.') },
          {
            type: 'check',
            question: mc('p8kx-c1', 'explain',
              q('Giả sử ba đổ đầy bình, chạy 20 km rồi mà kim vẫn nằm yên ở vạch F, sau đó mới nhích xuống. Vì sao?',
                'Suppose Dad fills the tank, rides 20 km while the needle stays at F, and only then does it move down. Why?'),
              [
                [q('Trong 20 km đầu động cơ chưa đốt tới xăng trong bình mà chỉ dùng hơi xăng còn sót trong ống', 'For the first 20 km the engine burns leftover vapor in the hose instead of tank fuel'),
                  q('Động cơ vẫn đốt xăng ngay từ lúc chạy — khi đổ đầy tràn, cái phao bên trong bình đang nằm ở đâu?', 'The engine burns fuel right away—when the tank is topped up, where is the float sitting inside?')],
                [q('Bình đầy thì phao đụng mức cao nhất và chìm bớt; xăng tụt qua tầm đó phao mới hạ', 'When full, the float hits its top stop; it drops only after fuel falls below that'),
                  q('Phao chạm mức cao nhất khi bình đầy, nên mực xăng phải hạ qua tầm đó thì phao mới bắt đầu hạ theo.', 'The float hits its upper limit in a full tank, so fuel must drop past that height before the float falls.'), true],
                [q('Mới đổ xong xăng còn lạnh nên nặng hơn bình thường, giữ cho kim bị dính chặt ngay vạch F', 'Freshly pumped fuel is colder and heavier, holding the needle stuck right at mark F'),
                  q('Xăng lạnh có làm kim dính lại được không? Con hình dung cái phao khi bình đã đầy sát nóc.', 'Could cold fuel make a needle stick? Picture the float when the tank is full to the top.')],
                [q('Mặt đồng hồ tự tắt mạch trong 20 km đầu để tiết kiệm điện bình ắc quy', 'The dash turns off the circuit for 20 km to save battery power'),
                  q('Nếu mạch tắt thì kim còn đứng ở vạch F được không? Con xem lại chỗ phao đang nằm.', 'If the circuit were off, could the needle still stay at F? Look again at where the float is.')]
              ],
              q('Khi đổ đầy bình, phao đã chạm giới hạn trên và bị ngập một phần. Chỉ khi mực xăng tụt xuống dưới tầm chặn đó, phao mới bắt đầu hạ xuống kéo kim đi theo.',
                'When filled to the top, the float hits its upper stop and stays partly submerged. Only after the fuel surface drops below that stop can the float begin to fall.'),
              { svg: figC1, alt: q('Bình xăng đầy sát nóc, phao chạm mức cao nhất và đồng hồ vẫn chỉ vạch F dù đi 20 km, hỏi vì sao.', 'Tank filled to top, float at upper limit and dial still at F after 20 km, asking why.') })
          },
          {
            type: 'chain',
            title: q('Số thật về xăng và mạch đo xăng', 'Real numbers on fuel and gauge circuits'),
            items: [
              { svg: figRealNum, alt: q('Số thật: 1 lít xăng nặng 0,72–0,78 kg theo EN 228; nhiều ô tô còn vài lít khi đèn báo sáng.', 'Real data: 1 L fuel weighs 0.72–0.78 kg (EN 228); many cars keep a few liters when the light turns on.'),
                text: q('Theo chuẩn EN 228, 1 lít xăng nặng khoảng 0,72–0,78 kg, nhẹ hơn 1 lít nước.', 'Under EN 228, 1 L of gasoline weighs about 0.72–0.78 kg, lighter than 1 L of water.') },
              { svg: figRealNum, alt: altInside,
                text: q('Chỉ xe loại này: đầy xăng thì dòng điện mạnh hơn; có hãng xe thiết kế ngược lại.', 'In this type, full tank means stronger current; some vehicle makers design it the other way.') },
              { svg: figRealNum, alt: altInside,
                text: q('Ở nhiều ô tô (HowStuffWorks), lúc đèn báo gần hết sáng lên, bình vẫn còn chừng vài lít.', 'In many cars (HowStuffWorks), when the low-fuel light turns on, a few liters still remain.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Kim đo số lít xăng chảy qua ống? Không: phao chỉ theo độ cao mặt xăng đang có trong bình.', 'Does the dial measure fuel flowing through a pipe? No: the float only tracks the fuel surface height.') },
          {
            type: 'check',
            question: mc('p8kx-c2', 'real-world',
              q('Giả sử thợ muốn biết kim xăng của một xe chỉ có đúng không. Cách kiểm nào chắc nhất?',
                'Suppose a mechanic wants to know whether a bike’s fuel gauge reads accurately. Which check is most reliable?'),
              [
                [q('Rút cạn bình, đổ từng 1 lít đong bằng ca, ghi vạch kim sau mỗi lít, làm lại ba lần', 'Drain tank, pour 1 L at a time, log dial marks, repeat three times'),
                  q('Đong từng 1 lít từ bình cạn và lặp lại ba lần cho thấy đúng mối liên hệ giữa số lít và vạch kim.', 'Measuring 1 L steps from empty and repeating three times reliably maps liters to needle marks.'), true],
                [q('Đổ đầy bình một lần rồi nhìn xem kim có tới vạch F không', 'Fill the tank once and just see if the needle reaches F'),
                  q('Chỉ coi lúc đầy ở vạch F thì làm sao biết các vạch ở giữa và gần vạch E có báo đúng không?', 'Checking only full mark F leaves you unsure whether halfway and near-empty marks are accurate.')],
                [q('Đem đặt cạnh một chiếc xe khác đang đậu kế bên rồi so hai cây kim xem có giống nhau không', 'Park it beside another bike and compare whether both fuel needles point the same way'),
                  q('Hai xe có thể đang chứa lượng xăng khác nhau hẳn — so như vậy có kiểm được kim đúng hay sai không?', 'Two bikes may hold different amounts of fuel—can comparing them tell if this gauge is accurate?')],
                [q('Chạy thử một đoạn ngoài đường rồi hỏi người lái xem cảm thấy kim xuống nhanh hay xuống chậm', 'Ride down the road and ask the rider whether the needle feels like it drops fast or slowly'),
                  q('Cảm giác của người lái có cho biết ở mỗi vạch bình còn đúng mấy lít không?', 'Can the feeling of a rider tell how many liters are left at each mark?')]
              ],
              q('Rút cạn bình, đong từng 1 lít đổ vào, ghi vị trí kim sau mỗi lít và lặp lại ba lần để kiểm đủ suốt thang đo và loại sai số ngẫu nhiên.',
                'Drain the tank, pour measured 1 L steps while logging the needle after each liter, and repeat three times to verify the full scale.'),
              { svg: figC2, alt: q('Ca đong đổ xăng vào bình và đồng hồ kim, hỏi cách kiểm nào chắc nhất để biết kim chỉ đúng không.', 'Measuring jug pouring into tank with fuel dial, asking which check is most reliable.') })
          },
          { type: 'callout', kind: 'warning', text: q('Hơi xăng rất dễ cháy: con KHÔNG mở nắp bình, không để lửa hay điện thoại đang gọi gần chỗ đổ xăng; sửa xe là việc của thợ.', 'Fuel vapor ignites easily: NEVER open the tank cap, keep flames and active calls away from pumps; leave repairs to mechanics.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt: phao nổi và con trượt đổi dòng điện trong mạch kín đẩy kim đồng hồ; 1 lít xăng nặng 0,72–0,78 kg.', 'Summary: float and slider vary current in a closed circuit to move the needle; 1 L fuel weighs 0.72–0.78 kg.') },
        keyPoints: [
          { svg: figInside, alt: altInside,
            text: q('Phao nhẹ nổi trên mặt xăng nhờ lực đẩy chất lỏng.', 'A light float rides on fuel by buoyant force.') },
          { svg: figInside, alt: altInside,
            text: q('Cần phao kéo con trượt chạy dọc dải dây cản điện.', 'The float arm moves a slider along a resistive strip.') },
          { svg: figInside, alt: altInside,
            text: q('Dòng điện trong mạch kín đổi theo vị trí con trượt.', 'Current in the closed circuit changes with slider position.') },
          { svg: figRealNum, alt: altInside,
            text: q('1 lít xăng nặng 0,72–0,78 kg; nhẹ hơn 1 lít nước.', '1 L of fuel weighs 0.72–0.78 kg, lighter than water.') }
        ],
        links: [
          { lesson: 'p8-circuits', note: q('Nối Mạch điện đơn giản: ôn mạch kín, mạch hở và chiều dòng điện trong dây dẫn.', 'Links to Simple circuits: review closed circuits, open circuits, and current in wires.') },
          { lesson: 'p8-buoyancy', note: q('Nối Lực đẩy Archimedes: ôn điều kiện nổi, chìm theo khối lượng riêng của vật và chất lỏng.', 'Links to Buoyant force: review float and sink conditions using object and liquid density.') }
        ]
      },

      practice: {
        questions: [
          mc('p8kx-p1', 'connect',
            q('Nối bài Lực đẩy: giả sử cái phao rỗng bị nứt, xăng ngấm đầy vào trong; bình vẫn còn nửa bình mà kim chỉ vạch E. Vì sao?',
              'Link to Buoyancy: suppose the hollow float cracks and fills with fuel; the tank is still half full yet the needle shows E. Why?'),
            [
              [q('Xăng ngấm vào làm phao phình to ra nên kẹt cứng ngay dưới nắp bình không nhúc nhích được', 'Fuel makes the float swell so it jams tightly under the tank lid'),
                q('Nếu phao kẹt ở sát nắp trên thì kim sẽ chỉ phía vạch nào thay vì vạch E?', 'If the float jammed at the top, which mark would the needle point to instead of E?')],
              [q('Xăng lọt vào trong phao hút hết dòng điện trong mạch khiến mặt đồng hồ bị tắt ngấm', 'Fuel inside the float drains all electric current so the dial turns off'),
                q('Xăng không hút hết dòng điện — khi phao rỗng bị xăng tràn đầy bên trong thì trọng lượng nó đổi sao?', 'Fuel does not drain current—when fuel fills a hollow float, how does its weight change?')],
              [q('Phao đầy xăng nặng hơn phần xăng nó chiếm chỗ nên chìm xuống đáy, kéo kim về E', 'Filled with fuel, the float sinks to the bottom and pulls the dial to E'),
                q('Xăng tràn đầy làm phao nặng hơn lực đẩy của xăng, nên phao chìm xuống đáy kéo cần và kim về vạch E.', 'Once full of fuel, the float weighs more than the buoyant push, sinking to the bottom and pulling the needle to E.'), true],
              [q('Xăng trong phao lạnh hơn làm dải dây cản điện co ngắn lại', 'Fuel inside the float is colder and shrinks the wire strip'),
                q('Xăng trong và ngoài phao có khác nhiệt độ không? Con so trọng lượng phao lúc này với lực đẩy của xăng.', 'Is the fuel inside the float at a different temperature? Compare the weight of the float now with the buoyant force.')]
            ],
            q('Phao vốn nổi nhờ khoang rỗng nhẹ. Khi nứt và đầy xăng, cả vỏ phao cộng xăng bên trong nặng hơn phần xăng nó chiếm chỗ nên phao chìm xuống đáy, kéo kim về vạch E.',
              'The float stays up because it is hollow. Once cracked and full of fuel, it outweighs the fuel it displaces, so it sinks to the bottom and pulls the needle to E.'),
            { svg: figP1, alt: q('Bình còn nửa xăng nhưng phao nứt chìm dưới đáy, đồng hồ chỉ vạch E, hỏi vì sao.', 'Half-full tank with cracked float sunk at the bottom and dial at E, asking why.') }),
          mc('p8kx-p2', 'find-error',
            q('Bạn Hưng nói: "Kim chỉ giữa vạch là chắc chắn còn đúng nửa số lít xăng, bình xe nào cũng vậy." Hưng sai ở đâu?',
              'Hung says: "When the needle is halfway, exactly half the liters of fuel are left, in every vehicle." Where is Hung wrong?'),
            [
              [q('Kim ở giữa vạch luôn có nghĩa là bình chỉ còn đúng một phần tư số lít xăng ban đầu', 'A halfway needle always means exactly one quarter of the starting liters remain'),
                q('Không phải lúc nào cũng là một phần tư — cái phao trong bình đo trực tiếp số lít hay đo độ cao?', 'It is not always a quarter—does the float measure liters directly or the height of the fuel surface?')],
              [q('Kim chỉ giữa vạch khi xe đang đứng yên, còn khi xe chạy kim luôn nhảy thẳng lên vạch F', 'The needle only reads halfway when parked and jumps straight to F while riding'),
                q('Con đã thấy kim nhảy vọt lên F lúc xe chạy bao giờ chưa? Thử nghĩ xem phao theo dõi điều gì trong bình.', 'Have you ever seen the needle jump to F while riding? Think about what the float really follows in the tank.')],
              [q('Mọi mặt đồng hồ xe máy đều cố tình vẽ vạch giữa lệch hẳn sang bên trái của chữ E', 'Every bike dashboard deliberately draws the middle mark shifted far toward E'),
                q('Đổi chỗ vẽ vạch có làm số lít trong bình đổi theo không? Con thử vẽ vài cái bình có hình khác nhau.', 'Would moving the mark change the liters in the tank? Try sketching a few tanks with different shapes.')],
              [q('Phao chỉ báo độ cao mặt xăng; bình phình trên hẹp dưới thì nửa chiều cao chưa chắc là nửa số lít', 'The float tracks fuel height; in a tapered tank, half height is not always half the liters'),
                q('Phao đo độ cao mặt xăng chứ không đong thể tích, nên với bình trên rộng dưới hẹp, nửa chiều cao không phải nửa số lít.', 'The float tracks height, not volume, so in a tank wider on top, half the height is not half the liters.'), true]
            ],
            q('Phao chỉ đi theo độ cao của mặt xăng. Nếu bình xăng phình rộng ở phía trên và hẹp ở phía dưới thì nửa chiều cao bình chứa ít hơn nửa số lít xăng.',
              'The float only follows the height of the fuel surface. In a tank that is wider near the top and narrower at the bottom, half the height holds less than half the liters.'),
            { svg: figP2, alt: q('Khung ghi lời bạn Hưng nói kim giữa vạch luôn còn đúng nửa số lít xăng, hỏi Hưng sai ở đâu.', 'Box quoting Hung saying a halfway needle always means half the liters left, asking where Hung is wrong.') }),
          mc('p8kx-p3', 'what-if',
            q('Giả sử phao nằm ở nửa sau của bình, xe đang leo một con dốc dài. Kim xăng dễ đổi ra sao dù chưa đổ thêm xăng, vì sao?',
              'Suppose the float sits in the rear half of the tank while the bike climbs a long hill. How does the needle likely change without refilling, and why?'),
            [
              [q('Kim hạ xuống sát vạch E vì leo dốc làm động cơ hút toàn bộ xăng dồn ra phía trước bình', 'The needle drops to E because climbing pulls all the fuel to the front of the tank'),
                q('Khi xe nghiêng mũi lên dốc, chất lỏng trong bình dồn về phía trước hay dồn về phía sau?', 'When the bike tilts nose-up on a hill, does liquid fuel pool toward the front or the back?')],
              [q('Xăng dồn về sau làm mặt xăng chỗ phao cao lên, kim nhích lên; xuống dốc thì ngược lại', 'Fuel pools at the back, lifting the rear float so the needle rises; downhill does the reverse'),
                q('Leo dốc làm xăng dồn về nửa sau nơi đặt phao nên mặt xăng ở đó dâng lên, đẩy kim nhích lên một chút.', 'Climbing shifts fuel to the rear where the float sits, raising the float and nudging the needle up.'), true],
              [q('Kim đứng yên hoàn toàn vì lực đẩy của xăng lên cái phao không bao giờ đổi khi xe nghiêng', 'The needle stays completely still because fuel never tilts inside a closed tank on a hill'),
                q('Mặt thoáng chất lỏng luôn nằm ngang — khi bình nghiêng lên dốc thì độ sâu xăng ở nửa sau đổi sao?', 'A liquid surface stays level—when the tank tilts uphill, how does fuel depth at the back change?')],
              [q('Kim quay ngược về vạch E rồi dừng hẳn vì mạch điện trên xe tự ngắt khi xe leo dốc cao', 'The needle drops to E and stops because the circuit shuts off on steep hills'),
                q('Xe leo dốc thì đèn và đồng hồ có tắt không? Con vẽ cái bình nghiêng rồi vẽ mặt xăng nằm ngang xem sao?', 'Do the lights and dials go off on a hill? Sketch a tilted tank with a level fuel surface: what do you see?')]
            ],
            q('Khi xe leo dốc, xăng dồn về phía sau bình làm mặt xăng tại vị trí phao dâng cao hơn, khiến kim nhích lên một chút dù chưa đổ xăng; lúc xuống dốc thì ngược lại.',
              'Climbing sends fuel toward the rear of the tank, raising the level at the rear float so the needle nudges up slightly; going downhill reverses it.'),
            { svg: figP3, alt: q('Bình xăng nghiêng lên dốc, xăng dồn về sau nâng phao trắng cao hơn, kèm mặt đồng hồ, hỏi kim đổi sao.', 'Tilted tank climbing a hill with fuel pooling at the rear under the float, asking how the dial changes.') }),
          {
            id: 'p8kx-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử bình xăng hình hộp, đáy rộng 500 cm²; mực xăng hạ từ 8 cm xuống 3 cm; xe tốn 2 lít cho 100 km. Xe đã đi bao nhiêu kilômét?',
              'Suppose a box-shaped tank has a 500 cm² base; fuel drops from 8 cm to 3 cm; the bike uses 2 L per 100 km. How many kilometers has it ridden?'
            ),
            figure: { svg: figP4, alt: q('Khung ghi bình hộp đáy 500 cm², mực xăng hạ từ 8 cm xuống 3 cm, xe tốn 2 lít cho 100 km, hỏi xe đã đi bao nhiêu km.', 'Box showing 500 cm² base, fuel drop 8 cm to 3 cm, 2 L per 100 km, asking km ridden.') },
            answer: 125, tolerance: 0, unit: q('km', 'km'),
            commonErrors: [
              { value: 75, feedback: q('75 km là con đã tính theo 3 cm xăng còn lại — đề hỏi quãng đường ứng với phần xăng đã hạ từ 8 cm xuống 3 cm?', '75 km uses the 3 cm left—how many centimeters did the fuel drop from 8 cm to 3 cm?') },
              { value: 200, feedback: q('200 km là con đã lấy cả chiều cao 8 cm lúc đầu — trong bình vẫn còn 3 cm xăng chưa dùng mà?', '200 km uses the full starting 8 cm—is the remaining 3 cm of fuel already used?') },
              { value: 250, feedback: q('250 km là con quên xe tốn 2 lít chứ không phải 1 lít cho mỗi 100 km — chia lại cho 2 nhé?', '250 km forgets the bike uses 2 L, not 1 L, for every 100 km—should you divide by 2?') }
            ],
            wrongFeedback: q('Con thử hỏi: phần xăng đã mất đi có hình gì, thể tích bao nhiêu lít, và chừng ấy lít chạy được bao xa?', 'Ask yourself: what shape is the used-up fuel, how many liters is it, and how far do that many liters go?'),
            hint: q('Trong hai số 8 cm và 3 cm, con cần số nào, hay cần phần chênh giữa hai số?', 'Of 8 cm and 3 cm, do you need one of them, or the gap between them?'),
            explain: q('Thể tích xăng đã dùng: 500 × (8 − 3) = 2 500 cm³ = 2,5 lít. Quãng đường xe đã đi: (2,5 : 2) × 100 = 125 km.',
              'Fuel used: 500 × (8 − 3) = 2 500 cm³ = 2.5 L. Distance ridden: (2.5 / 2) × 100 = 125 km.')
          },
          {
            id: 'p8kx-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng diễn ra trong cụm đo xăng khi mực xăng trong bình vơi dần đi.',
              'Put the 5 stages in the fuel gauge system in order as the fuel in the tank gets used up.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 joined by arrows for ordering five stages.') },
            items: [
              { text: q('Mực xăng trong bình hạ xuống', 'The fuel level in the tank drops') },
              { text: q('Phao hạ xuống theo mặt xăng', 'The float lowers with the fuel surface') },
              { text: q('Cần phao đẩy con trượt sang chỗ khác', 'The float arm moves the slider to a new spot') },
              { text: q('Dòng điện trong mạch thay đổi', 'The electric current in the circuit changes') },
              { text: q('Kim xăng quay về phía vạch E', 'The fuel needle turns toward mark E') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Mực xăng hạ -> phao hạ theo -> cần phao đẩy con trượt -> dòng điện thay đổi -> kim quay về phía vạch E.',
              'Fuel level drops -> float lowers -> arm moves slider -> circuit current changes -> needle turns toward E.')
          },
          mc('p8kx-p6', 'real-world',
            q('Bảng bốn cái phao giả sử (khối lượng riêng 0,30 tới 0,95 g/cm³, bền 1 tới 9 năm): cần phao có khối lượng riêng không quá 0,60 g/cm³ và bền ít nhất 5 năm. Chọn phao nào?',
              'Table of four supposed floats (density 0.30 to 0.95 g/cm³, life 1 to 9 years): need density at most 0.60 g/cm³ and life at least 5 years. Which float?'),
            [
              [q('Phao A, vì 0,30 g/cm³ là nhẹ nhất trong cả bốn phao', 'Float A, because 0.30 g/cm³ is the lightest density'),
                q('Phao A nhẹ 0,30 g/cm³ đạt mức không quá 0,60, nhưng bền 1 năm có đạt ít nhất 5 năm không?', 'Float A passes 0.60 with 0.30 g/cm³, yet does 1 year reach at least 5 years?')],
              [q('Phao B, vì ngâm trong xăng bền tới 9 năm, lâu nhất trong cả bảng', 'Float B, because lasting 9 years in fuel is the longest in the table'),
                q('Phao B bền 9 năm, nhưng khối lượng riêng 0,95 g/cm³ lớn hơn cả xăng thì có nổi được không?', 'Float B lasts 9 years, yet 0.95 g/cm³ is heavier than fuel—would it even float?')],
              [q('Phao C, vì đạt cả hai mức: 0,45 g/cm³ (≤ 0,60) và bền 8 năm (≥ 5)', 'Float C, meeting both: 0.45 g/cm³ (≤ 0.60) and 8 years (≥ 5)'),
                q('Phao C nhẹ 0,45 g/cm³ nên nổi rõ trên xăng và bền 8 năm, đạt đủ cả hai yêu cầu.', 'Float C is light at 0.45 g/cm³ so it floats well on fuel and lasts 8 years, meeting both limits.'), true],
              [q('Phao D, vì khối lượng riêng 0,90 g/cm³ và bền 2 năm đều lớn hơn Phao A', 'Float D, since 0.90 g/cm³ and 2 years are both higher than Float A'),
                q('So 0,90 với 0,60 và 2 năm với 5 năm xem Phao D có đạt điều kiện nào không?', 'Compare 0.90 with 0.60 and 2 years with 5—does Float D meet either rule?')]
            ],
            q('Chỉ Phao C đạt cả hai điều kiện: khối lượng riêng 0,45 g/cm³ (≤ 0,60) để nổi rõ trên xăng và bền 8 năm (≥ 5). Phao A quá mau hỏng (1 năm), Phao B và D quá nặng sẽ chìm trong xăng.',
              'Only Float C meets both limits: 0.45 g/cm³ (≤ 0.60) to float clearly on fuel and 8 years life (≥ 5). Float A fails durability (1 yr); B and D are too dense and sink.'),
            { svg: figP6, alt: q('Bảng bốn cái phao giả sử: A 0,30 và 1 năm; B 0,95 và 9 năm; C 0,45 và 8 năm; D 0,90 và 2 năm.', 'Table of four supposed floats: A 0.30, 1 yr; B 0.95, 9 yr; C 0.45, 8 yr; D 0.90, 2 yr.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử quanh kim xăng: hai xe cùng loại khác phản ứng kim, thí nghiệm phao trong chậu nước và câu hỏi của em nhỏ.',
          'Three supposed cases around fuel gauges: two identical bikes with different needle behavior, a water-basin float test, and a kid’s dangerous idea.'
        ),
        questions: [
          mc('p8kx-a1', 'real-world',
            q('Giả sử hai xe cùng loại; kim xe phải lên xuống đúng; kim xe trái đứng yên giữa vạch dù vừa đổ đầy hay gần cạn. Nghi gì và kiểm sao?',
              'Suppose two identical bikes sit side by side; the right dial works, the left stays stuck halfway whether full or nearly empty. Suspect and test?'),
            [
              [q('Nghi cần phao bị kẹt; nhờ thợ tháo cụm phao, để dây nối, nâng hạ tay coi kim chạy không', 'Suspect stuck float arm; have mechanic remove unit, keep wires, lift by hand to watch dial'),
                q('Nhờ thợ tháo cụm phao còn nối dây rồi nâng hạ bằng tay tách rõ lỗi kẹt cần phao khỏi lỗi đồng hồ.', 'Having a mechanic lift the wired float arm by hand cleanly separates a stuck arm from a broken dial.'), true],
              [q('Nghi xăng xe trái bị đặc; thay sang loại xăng mới rồi chạy thử', 'Suspect thick fuel stopped it; switch fuel type and test ride'),
                q('Đề có nói hai xe đổ xăng khác nhau không? Con đi từ mặt xăng lên kim, xem tín hiệu có thể đứt ở khúc nào?', 'Does the question say the bikes use different fuel? Go from fuel to needle: where could the signal be blocked?')], 
              [q('Nghi mặt đồng hồ xe trái hết pin riêng; gõ thật mạnh lên mặt kính đồng hồ xem kim có rơi không', 'Suspect the left dial ran out of its own battery; tap the glass hard to see if it drops'),
                q('Gõ mạnh thì con biết được chỗ hư hay chỉ làm bể kính? Có cách nào thử từng bộ phận một không?', 'Would hard tapping show the fault or just crack the glass? Is there a way to test one part at a time?')],
              [q('Nghi bình xăng xe trái nhỏ hơn xe phải; chỉ cần đổ đầy thêm nhiều lần nữa xem kim có tự hết kẹt', 'Suspect the left tank is smaller; just keep refilling to see if the needle frees itself'),
                q('Hai xe cùng loại thì bình có khác cỡ không? Đổ thêm nhiều lần có cho con biết chỗ nào hư không?', 'Do two bikes of one model have different tanks? Would more refills tell you which part has failed?')]
            ],
            q('Nghi cần phao bị kẹt ở vị trí giữa. Nhờ thợ tháo cụm phao ra ngoài, vẫn giữ dây điện nối, bật khoá rồi nâng lên hạ xuống bằng tay xem kim trên đồng hồ có chạy theo không.',
              'Suspect a jammed float arm. Have a mechanic remove the float assembly while wired, turn the key on, and move the float up and down by hand to see if the needle follows.'),
            { svg: figA1, alt: q('Đồng hồ xe trái kim đứng yên giữa vạch, đồng hồ xe phải kim lên xuống bình thường, hỏi nghi gì và kiểm sao.', 'Left dial stuck halfway vs right dial moving normally, asking suspect and test.') }),
          mc('p8kx-a2', 'real-world',
            q('Giả sử nhóm con làm mô hình bằng nước, muốn biết phao xốp hay phao gỗ nhô lên khỏi mặt nước nhiều hơn. So sao cho công bằng?',
              'Suppose your group uses water to test whether a foam float or a wood float sticks farther out of water. How do you compare fairly?'),
            [
              [q('Cắt miếng xốp thật dày còn miếng gỗ thật mỏng rồi thả cùng lúc vào chậu nước đo chiều cao', 'Cut a very thick foam piece and a thin wood piece, drop both in water, and measure height'),
                q('Nếu hai phao khác kích cỡ nhau thì sao biết nhô cao hơn là do chất liệu hay do miếng xốp dày hơn?', 'Different thicknesses mix up material density with how thick each piece was cut.')],
              [q('Thả phao xốp vào chậu nước muối mặn còn thả phao gỗ vào chậu nước ngọt rồi đo phần nhô lên', 'Put the foam float in salty water and the wood float in fresh water, then measure'),
                q('Hai chất lỏng khác khối lượng riêng cho lực đẩy khác nhau — muốn so hai phao phải dùng chậu nước thế nào?', 'Different liquids give different buoyant pushes—what should both floats be tested in?')],
              [q('Ấn phao gỗ chìm xuống sâu rồi thả tay, còn phao xốp chỉ đặt nhẹ lên mặt nước và đo ngay lúc sóng', 'Push the wood deep under before letting go, set foam gently, and measure while waves ripple'),
                q('Thả khác cách và đo lúc mặt nước đang sóng sánh làm lệch số đo — cần thả và chờ nước ra sao?', 'Dropping them differently and measuring during ripples skews readings—how should you release and wait?')],
              [q('Hai phao cùng hình, cùng cỡ, cùng chậu nước, thả nhẹ như nhau, chờ lặng, đo thước ba lần', 'Same shape and size in one basin, placed gently, wait till calm, measure three times'),
                q('Giữ giống hình, cỡ, cùng chậu nước, thả nhẹ, chờ nước lặng và đo thước lặp ba lần mới công bằng.', 'Matching shape, size, and water basin, placing gently, waiting till still, and measuring thrice is fair.'), true]
            ],
            q('Làm hai phao cùng hình, cùng kích cỡ, thả nhẹ như nhau vào cùng một chậu nước, chờ mặt nước lặng hẳn rồi đo phần nhô lên bằng thước và lặp lại ba lần.',
              'Give both floats the same shape and size, place them gently in the same water basin, wait until the water is calm, measure the height above water with a ruler, and repeat three times.'),
            { svg: figA2, alt: q('Hai chậu nước vẽ phao xốp trắng và phao gỗ nâu cùng cỡ nổi trên mặt nước, hỏi so sao cho công bằng.', 'Two water basins with equal-sized white foam and brown wood floats, asking how to compare fairly.') }),
          {
            id: 'p8kx-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Em nhỏ nói: "Kim xăng hư rồi, mở nắp bình ra, bật quẹt rọi vô là thấy còn bao nhiêu!" Con trả lời em nhỏ thế nào?',
              'A younger child says: "The fuel gauge is broken—open the tank cap and shine a lighter inside to see how much is left!" How do you reply?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi lời em nhỏ đòi mở nắp bình xăng bật lửa rọi vô xem, hỏi con trả lời sao.', 'Neutral frame quoting a child wanting to open the fuel tank and shine a flame inside, asking how you reply.') },
            points: [
              q('Không bao giờ bật lửa gần bình xăng: hơi xăng gặp lửa sẽ bùng cháy rất nguy hiểm.', 'Never light a flame near a tank: fuel vapor ignites dangerously.'),
              q('Trẻ em không tự mở nắp bình xăng hay tự sửa cụm kim xăng.', 'Kids must never open the fuel cap or try to fix the gauge.'),
              q('Báo ngay cho người lớn đem xe ra tiệm sửa hoặc ghé cây xăng đổ thêm.', 'Tell an adult right away to visit a mechanic or refuel at a station.')
            ],
            model: q(
              'Không bao giờ được làm vậy nha em! Hơi xăng bay lên gặp lửa là bùng cháy liền, nguy hiểm lắm. Tụi mình không được tự mở nắp bình xăng; phải báo cho ba mẹ đem xe ra tiệm cho thợ kiểm tra hoặc ghé cây xăng đổ thêm cho an toàn.',
              'Never do that! Gasoline vapor rises out and bursts into flames near any spark or lighter. We must never open the fuel tank cap ourselves; let’s tell an adult to take the bike to a mechanic or stop at a fuel station safely.'
            ),
            explain: q('Câu trả lời tốt nêu đủ ba ý: không bao giờ đưa lửa lại gần vì hơi xăng gặp lửa bùng cháy; không tự mở nắp bình; báo người lớn đưa xe ra tiệm sửa hoặc ghé cây xăng đổ thêm.',
              'A strong reply covers three points: never bring flames near because fuel vapor ignites, never open the tank cap yourself, and tell an adult to visit a mechanic or refuel.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà (chỉ dùng nước, KHÔNG dùng xăng): lấy ca nhựa trong, thả một miếng xốp nhỏ có cắm que tăm thẳng đứng; rót nước từng ly, dán băng keo đánh dấu đầu que tăm sau mỗi ly; vẽ lại 5 vạch, viết 2 câu nói vạch nào giống vạch E, vạch nào giống vạch F và vì sao.',
          'At-home task (use water ONLY, NEVER gasoline): take a clear plastic jug, float a small foam piece holding an upright toothpick; pour water cup by cup, tape-mark the toothpick tip after each cup; sketch 5 marks and write 2 sentences saying which mark matches E, which matches F, and why.'
        )
      },

      review: {
        cards: [
          { id: 'p8kx-r1', front: q('Bộ phận nào bên trong bình xăng kín theo dõi mực xăng lên xuống?', 'What part inside a sealed fuel tank tracks the fuel level going up and down?'),
            back: q('Một cái phao nhẹ luôn nổi trên mặt xăng nhờ lực đẩy của chất lỏng; mực xăng lên thì phao lên, mực xăng xuống thì phao xuống.', 'A light float riding on the fuel surface by buoyant force; as the fuel level rises or drops, the float moves with it.') },
          { id: 'p8kx-r2', front: q('Vị trí của phao trong bình truyền tín hiệu lên mặt đồng hồ bằng cách nào?', 'How does the float position inside the tank send its signal to the dashboard dial?'),
            back: q('Phao gắn vào cần đẩy con trượt trên dải dây cản điện; con trượt đổi chỗ làm đổi dòng điện trong mạch kín, đẩy kim tới vạch tương ứng.', 'The float arm moves a slider along a resistive wire strip, changing electric current in the closed circuit to turn the needle.') },
          { id: 'p8kx-r3', front: q('1 lít xăng nặng khoảng bao nhiêu kilôgam theo chuẩn EN 228?', 'Roughly how much does 1 liter of gasoline weigh under standard EN 228?'),
            back: q('Khoảng 0,72–0,78 kg (720–775 kg/m³ ở 15 °C), nhẹ hơn 1 lít nước nên phao cần có khối lượng riêng nhỏ hơn xăng mới nổi được.', 'About 0.72–0.78 kg (720–775 kg/m³ at 15 °C), lighter than 1 L of water, so the float must be less dense than fuel to float.') },
          { id: 'p8kx-r4', front: q('Mọi hãng xe có thiết kế đầy xăng thì dòng điện mạnh hơn giống nhau hết không?', 'Do all vehicle makers use stronger electric current for a full tank?'),
            back: q('Không: ở loại xe trong bài thì đầy xăng dòng điện mạnh hơn, nhưng có hãng xe thiết kế ngược lại.', 'No: in the type shown here a full tank gives stronger current, while some makers wire it the opposite way.') },
          { id: 'p8kx-r5', front: q('Quy tắc an toàn quan trọng nhất quanh bình xăng và chỗ đổ xăng là gì?', 'What is the most important safety rule around fuel tanks and fuel stations?'),
            back: q('Hơi xăng rất dễ cháy: không tự mở nắp bình, không để lửa hay điện thoại đang gọi gần chỗ đổ xăng; việc sửa xe để thợ làm.', 'Fuel vapor ignites easily: never open the tank cap, keep flames and active phone calls away from pumps, and leave repairs to mechanics.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
