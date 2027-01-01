/* Lesson: p8-hair-dryer — Máy sấy tóc: dây nung đỏ rực, sao vỏ nhựa không chảy? /
 * The hair dryer: why does a glowing wire not melt the case?
 * Bài mở rộng phần Tác dụng của dòng điện (KHTN 8).
 *
 * Kĩ năng đo:
 * - p8-ms-why: p8ms-c1 p8ms-p1 p8ms-p2 p8ms-p3 p8ms-a1
 * - p8-ms-act: p8ms-c2 p8ms-p4 p8ms-p5 p8ms-p6 p8ms-a2 p8ms-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; mục [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Royal Academy of Engineering, tạp chí Ingenia, https://ingenia.org.uk/articles/how-does-a-hairdryer-work/ [trích]:
 *   dây nung nickel pha chromium quấn trên tấm mica, quạt phía sau; toả tới 2 000 W; công tắc hai kim loại ngắt máy khi quá nóng.
 * - HowStuffWorks, https://home.howstuffworks.com/hair-dryer.htm [trích]:
 *   gió ra nóng tuỳ nhiệt dây nung và thời gian không khí ở trong ống; thanh hai kim loại nở khác nhau nên cong ngắt điện; bụi bít lưới làm quá nóng.
 * - Trung tâm Người tiêu dùng Quốc gia Nhật Bản (2023), https://www.kokusen.go.jp/news/data/n-20230614_2.html [trích]:
 *   máy bám bụi miệng gió 132,7 °C, chùi sạch còn 97,6 °C, máy mới cùng loại 95,0 °C.
 * - Viện Tiêu chuẩn Mỹ (NIST, 1976), https://nvlpubs.nist.gov/nistpubs/Legacy/IR/nbsir76-1112.pdf [trích]:
 *   bịt bớt đường gió hay quạt chậm làm gió ra nóng hơn nhiều; có loại gần 200 °C mới ngắt.
 * - sai, https://www.youtube.com/watch?v=l6TaYIYTIlk [xem]:
 *   dây nung, động cơ, quạt, công tắc; máy tự ngắt khi quá nóng.
 * - Radar Global 3D, https://www.youtube.com/watch?v=vQvkXFz7RP0 [xem]:
 *   quạt hút gió từ sau, đẩy qua dây nung; bít gió thì nóng vọt, chỗ tiếp xúc cong hở mạch; không để gần nước.
 *
 * Quy ước số liệu: mọi con số trong câu hỏi (trừ số đo thật có nguồn ở trên) đều là giả sử (ghi rõ trên màn hình);
 * tình huống tiệm thú cưng (a1) và vòng dây đỏ mờ hơn ở phía quạt (trò 2) là suy luận hợp lí, chưa có nguồn đo riêng. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', SHELL = '#14b8a6', SHELL_D = '#0f766e', COIL = '#ea580c',
    FAN = '#94a3b8', BIMET = '#f97316', DUST = '#92400e';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|W|J|kJ|phút|giây|gang|lớp|lần|câu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|W|J|kJ|min|s|layers?|times?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + (extra || '') + '/>';
  }
  function path(d, stroke, sw, fill, extra) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) + '"' + (extra || '') + '/>';
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 3.4); }

  function dryer(cx, cy, opts) {
    opts = opts || {};
    var sc = opts.sc || 1;
    var w = Math.round(136 * sc), h = Math.round(54 * sc);
    var s = rect(cx - w / 2, cy - h / 2, w, h, SHELL, SHELL_D, 1.8, 12);
    s += rect(cx - Math.round(18 * sc), cy + h / 2 - 2, Math.round(24 * sc), Math.round(32 * sc), SHELL, SHELL_D, 1.8, 6);
    s += rect(cx - w / 2 + 8, cy - h / 2 + 7, w - 14, h - 14, '#f8fafc', LINE, 1.1, 6);
    s += path('M' + (cx - w / 2 + 4) + ',' + (cy - h / 2 + 10) + ' V' + (cy + h / 2 - 10), LINE, 2);
    if (opts.dust) {
      s += '<circle cx="' + (cx - w / 2 + 2) + '" cy="' + (cy - 8) + '" r="4" fill="' + DUST + '"/>' +
        '<circle cx="' + (cx - w / 2 + 2) + '" cy="' + cy + '" r="4.5" fill="' + DUST + '"/>' +
        '<circle cx="' + (cx - w / 2 + 2) + '" cy="' + (cy + 8) + '" r="4" fill="' + DUST + '"/>';
    }
    var fx = cx - Math.round(36 * sc);
    s += '<circle cx="' + fx + '" cy="' + cy + '" r="' + (4.5 * sc).toFixed(1) + '" fill="' + FAN + '" stroke="' + LINE + '" stroke-width="1.1"/>' +
      path('M' + fx + ',' + (cy - Math.round(13 * sc)) + ' L' + fx + ',' + (cy + Math.round(13 * sc)), opts.stopped ? RED : FAN, 2.6);
    var cStart = cx - Math.round(8 * sc);
    s += path('M' + cStart + ',' + (cy - Math.round(11 * sc)) + ' L' + (cStart + Math.round(10 * sc)) + ',' + (cy + Math.round(11 * sc)) +
      ' L' + (cStart + Math.round(20 * sc)) + ',' + (cy - Math.round(11 * sc)) + ' L' + (cStart + Math.round(30 * sc)) + ',' + (cy + Math.round(11 * sc)) +
      ' L' + (cStart + Math.round(40 * sc)) + ',' + (cy - Math.round(11 * sc)), opts.hot ? RED : COIL, 2.4);
    if (opts.air !== false) {
      s += S.arrow(cx - w / 2 - Math.round(28 * sc), cy, cx - w / 2 - 4, cy, BLUE, opts.weak ? 2 : 3);
      s += S.arrow(cx + w / 2 + 4, cy, cx + w / 2 + Math.round(28 * sc), cy, RED, opts.weak ? 2 : 3);
    }
    return s;
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    dryer(200, 74, { hot: true }) +
    lab(200, 156, 'dây đỏ rực, sao vỏ vẫn mát?', 'red coil, why cool case?', RED, 22) +
    same(200, 204, '?', RED, 26),
    228
  );

  var figInside = card(
    dryer(200, 76, {}) +
    lab(200, 158, 'lưới sau -> quạt -> dây nung', 'mesh -> fan -> heating wire', BLUE, 22),
    200
  );

  var figWire = card(
    rect(82, 54, 236, 40, '#e2e8f0', LINE, 1.8, 6) +
    path('M112,44 L128,104 L144,44 L160,104 L176,44 L192,104 L208,44 L224,104 L240,44 L256,104', COIL, 3) +
    lab(200, 156, 'dây nung trên tấm cách điện', 'coil on insulating plate', RED, 22),
    200
  );

  var figSwitch = card(
    rect(112, 60, 176, 14, BIMET, LINE, 1.5, 3) +
    rect(112, 74, 176, 14, FAN, LINE, 1.5, 3) +
    '<circle cx="294" cy="74" r="6" fill="' + GREEN + '"/>' +
    lab(200, 156, 'công tắc hai lá kim loại', 'two-metal strip switch', BLUE, 22),
    200
  );

  var figRealNum = card(
    lab(200, 26, 'Số đo thật ở máy sấy tóc', 'Measured hair dryer data', INK, 22) +
    rect(10, 62, 380, 58, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 86, 'Công suất: 1 000–2 000 W', 'Power: 1 000–2 000 W', BLUE, 22) +
    rect(10, 132, 380, 58, '#ffffff', RED, 1.8, 10) +
    lab(200, 154, 'Bụi 132,7; sạch 97,6 °C', 'Dust 132.7; clean 97.6 °C', RED, 22),
    208
  );

  var figSummary = card(
    dryer(200, 68, { sc: 0.9 }) +
    path('M200,126 V232', '#cbd5e1', 2) +
    lab(100, 156, 'toả nhiệt', 'heats up', RED, 22) +
    lab(300, 156, 'quạt đẩy gió', 'fan pushes air', BLUE, 22) +
    lab(100, 206, 'tấm cách điện', 'insulator plate', GREEN, 22) +
    lab(300, 206, 'hai kim loại', 'two-metal strip', BLUE, 22),
    248
  );

  var figC1 = card(
    dryer(102, 74, { sc: 0.72, weak: true, hot: true }) +
    dryer(298, 74, { sc: 0.72 }) +
    lab(102, 148, 'gió yếu: nóng', 'weak: hotter', RED, 22) +
    lab(298, 148, 'gió mạnh', 'strong air', BLUE, 22) +
    lab(200, 202, 'vì sao gió trái nóng hơn?', 'why is left air hotter?', RED, 22),
    240
  );

  var figC2 = card(
    dryer(200, 74, { dust: true, weak: true }) +
    lab(200, 152, 'lưới bám bụi tóc, hay tắt', 'dusty mesh, shuts off', RED, 22) +
    lab(200, 204, 'làm cách nào hợp nhất?', 'which fix works best?', RED, 22),
    242
  );

  var figP1 = card(
    rect(112, 56, 176, 16, FAN, LINE, 1.5, 3) +
    rect(112, 72, 176, 16, BIMET, LINE, 1.5, 3) +
    lab(200, 128, 'lá dưới nở nhiều hơn', 'bottom expands more', RED, 22) +
    lab(200, 188, 'cong về đâu, mạch ra sao?', 'bends which way, circuit?', RED, 22),
    228
  );

  var figP2 = card(
    rect(12, 18, 376, 132, '#ffffff', LINE, 1.8, 12) +
    lab(200, 58, 'Cùng dòng điện nên dây cắm', 'Same current so power cord', INK, 22) +
    lab(200, 106, 'cũng phải nóng đỏ như dây!', 'must glow red like the coil!', INK, 22) +
    lab(200, 188, 'Bạn Nam nhầm ở chỗ nào?', 'Where is Nam wrong?', RED, 22),
    230
  );

  var figP3 = card(
    dryer(200, 74, { stopped: true, hot: true, air: false }) +
    lab(200, 152, 'quạt đứng, dây còn điện', 'fan stops, coil still on', RED, 22) +
    lab(200, 204, 'trong nửa phút xảy ra gì?', 'what happens right away?', RED, 22),
    242
  );

  var figP4 = card(
    rect(10, 18, 380, 134, '#f8fafc', LINE, 1.6, 8) +
    lab(200, 56, 'máy 1 200 W; quạt 50 W', 'dryer 1 200 W; fan 50 W', INK, 22) +
    lab(200, 108, 'sấy trong 4 phút', 'run for 4 minutes', BLUE, 22) +
    lab(200, 192, 'dây nung toả mấy kJ?', 'how many kJ from coil?', RED, 22),
    234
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
      ['A', '82', '5'],
      ['B', '41', '22'],
      ['C', '55', '9'],
      ['D', '68', '14']
    ];
    var s = lab(56, 28, 'Máy', 'Dryer', SLATE, 22) +
      lab(170, 28, 'Gió (°C)', 'Air (°C)', SLATE, 22) +
      lab(314, 28, 'Khô (ph)', 'Dry (m)', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 68;
      s += rect(16, y0, 368, 56, '#ffffff', '#94a3b8', 1.4, 8, ' class="trow" data-dryer="' + r[0] + '" data-temp="' + r[1] + '" data-min="' + r[2] + '"') +
        same(56, y0 + 24, r[0], INK, 22) +
        same(170, y0 + 24, r[1], INK, 22) +
        same(314, y0 + 24, r[2], INK, 22);
    });
    return card(s + lab(200, 352, '≤ 60 °C và ≤ 12 phút: ?', '≤ 60 °C & ≤ 12 min: ?', RED, 22), 392);
  })();

  var figA1 = card(
    dryer(102, 74, { sc: 0.72 }) +
    dryer(298, 74, { sc: 0.72 }) +
    lab(102, 148, 'phòng: tốt', 'room: fine', BLUE, 22) +
    lab(298, 148, 'tiệm: 5p tắt', 'shop: 5m off', RED, 22) +
    lab(200, 202, 'nghi gì và kiểm thế nào?', 'suspect and test how?', RED, 22),
    240
  );

  var figA2 = card(
    rect(24, 24, 156, 108, '#ffffff', LINE, 1.8, 8) +
    rect(220, 24, 156, 108, '#ffffff', LINE, 1.8, 8) +
    lab(102, 86, 'mức A', 'level A', INK, 22) +
    lab(298, 86, 'mức B', 'level B', INK, 22) +
    lab(200, 184, 'bày thử công bằng sao?', 'fair test how?', RED, 22),
    228
  );

  var figA3 = card(
    rect(20, 18, 360, 134, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 58, 'Máy sấy tự tắt là hư rồi,', 'The dryer shut off so it', INK, 22) +
    lab(200, 106, 'quăng đi mua máy mới!', 'broke—throw it away!', INK, 22) +
    lab(200, 188, 'Con trả lời em sao?', 'How do you reply?', '#334155', 22),
    226
  );

  var altInside = q('Mặt cắt máy sấy vỏ xanh ngọc: lưới phía sau, quạt ba cánh xám, dây nung đỏ cam và mũi tên gió xanh vào, gió đỏ ra.', 'Cutaway teal hair dryer showing rear grille, grey fan, orange-red heating coil, blue intake arrow, and red outlet arrow.');
  var altWire = q('Dây nung uốn lò xo đỏ cam quấn trên tấm đỡ cách điện màu xám nhạt.', 'Orange-red coiled heating wire wound on a light-grey insulating support plate.');
  var altSwitch = q('Thanh công tắc gồm hai lá kim loại cam và xám ép sát nhau nối với tiếp điểm mạch điện.', 'Two-metal strip switch made of orange and grey metal layers bonded together at an electrical contact.');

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
    id: 'p8-hair-dryer',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng Tác dụng của dòng điện: dây nung trong máy sấy đỏ rực, sao vỏ nhựa cầm vẫn mát?',
      'Extension on Effects of electric current: with a glowing coil inside, why does the dryer case stay cool?'
    ),
    terms: [
      q('dòng điện', 'electric current'),
      q('tác dụng nhiệt', 'heating effect'),
      q('dây dẫn', 'conductor'),
      q('vật cách điện', 'insulator'),
      q('mạch hở', 'open circuit'),
      q('mạch kín', 'closed circuit'),
      q('dẫn nhiệt', 'conduction'),
      q('đối lưu', 'convection'),
      q('nở vì nhiệt', 'thermal expansion')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'sai', verified: '2026-12-31', title: q('Bên trong máy sấy tóc có gì?', 'What is inside a hair dryer? (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=l6TaYIYTIlk' },
      { kind: 'video', lang: 'en', source: 'Radar Global 3D', verified: '2026-12-31', title: q('Máy sấy tóc chạy ra sao và tự ngắt thế nào? (tiếng Anh)', 'How a hair dryer works and shuts itself off'), url: 'https://www.youtube.com/watch?v=vQvkXFz7RP0' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Mẹ sấy tóc cho con trước giờ đi học. Con ngó vào miệng máy thấy mấy vòng dây đỏ hồng như than, vậy mà vỏ nhựa cầm vẫn mát. Hôm qua đang sấy máy tự tắt ngang, mẹ rút điện chờ nguội rồi cắm lại máy lại chạy bình thường.',
          'Mom dries your hair before school. Peeking inside the nozzle you see coils glowing red like embers, yet the plastic case stays cool. Yesterday it shut off mid-use, cooled down unplugged, and ran fine again.'
        ),
        prompt: q(
          'Dây bên trong nóng đỏ rực, vì sao vỏ nhựa không chảy và máy lại tự tắt rồi chạy lại được?',
          'With red-hot coils inside, why does the plastic case not melt and how can it shut off then restart?'
        ),
        figure: {
          svg: figHook,
          alt: q('Mặt cắt máy sấy tóc màu xanh ngọc có dây nung đỏ rực bên trong và dấu hỏi.', 'Cutaway teal hair dryer with red-hot coils inside and a question mark.')
        },
        options: [
          { text: q('Vỏ làm bằng loại nhựa không bao giờ nóng lên, dù dây nung có áp sát vào nó suốt buổi', 'The case is a plastic that never warms up, even with the glowing wire pressed against it') },
          { text: q('Quạt đẩy gió qua dây nung trên tấm cách điện, còn công tắc nhiệt tự ngắt khi quá nóng', 'A fan blows air past insulated coils, and a heat switch cuts power if overheated') },
          { text: q('Dây chỉ đỏ lên lúc mới bật rồi nguội ngay, còn gió nóng là do cánh quạt quay thật nhanh', 'The wire glows only at the start and cools at once; the fast-spinning fan makes the hot air') }
        ],
        answer: 1,
        reveal: q(
          'Dây nung quấn trên tấm cách điện, còn quạt liên tục hút không khí phòng đẩy qua ống nên vỏ nhựa không bị nung chảy; thêm công tắc hai kim loại tự ngắt điện khi quá nóng rồi đóng lại khi nguội.',
          'The coil sits on an insulating plate while the fan pushes room air through so the shell does not melt; a two-metal switch cuts power if overheated and closes again when cool.'
        )
      },

      explore: {
        intro: q(
          'Máy mẫu giả sử: nấc vừa, gió ra 60 °C, phòng 25 °C, lưới sạch; các ca trò 1 đều giả sử. Đoán trước rồi xem.',
          'Supposed baseline dryer: medium heat, 60 °C air, 25 °C room, clean mesh; game 1 cases are supposed. Guess first.'
        ),
        widget: 'p8-hair-dryer/lab',
        tasks: [
          { id: 'p8ms-t1', auto: true, text: q('Mở Gió ra nóng hơn hay mát hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Is the outlet air hotter or cooler? Get 4 cases right on the first guess.') },
          { id: 'p8ms-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'p8ms-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: trong sáu ca vừa đoán, những ca làm đổi độ nóng của gió có chung điều gì?', 'Answer for yourself, then tick: in the six cases, what do the ones that changed the air temperature have in common?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Bên trong máy sấy tóc gồm những bộ phận chính nào?', 'What are the main parts inside a hair dryer?'),
            items: [
              { svg: figInside, alt: altInside,
                text: q('Trong máy sấy có một dây nung và một cái quạt nhỏ; bật máy thì cả hai cùng chạy.', 'Inside sits a heating wire and a small fan; turning the dryer on runs both.') },
              { svg: figWire, alt: altWire,
                text: q('**Dòng điện** đi qua dây nung làm dây nóng lên: đó là **tác dụng nhiệt** của dòng điện.', '**Electric current** heats the wire—that is the **heating effect** of electric current.') },
              { svg: figWire, alt: altWire,
                text: q('Dây nung làm từ nickel pha chromium, chịu nóng đỏ lâu hỏng, quấn trên tấm đỡ cách điện.', 'The nickel-chromium coil endures red heat and wraps around an insulating support plate.') },
              { svg: figInside, alt: altInside,
                text: q('Quạt hút không khí phòng qua lưới phía sau, đẩy qua dây nung rồi ra miệng máy.', 'The fan pulls room air through the rear mesh, pushes it past the coil, and out.') },
              { svg: figSwitch, alt: altSwitch,
                text: q('Trong ống còn một công tắc nhỏ làm bằng hai lá kim loại khác nhau ép dính vào nhau.', 'Inside sits a small switch made of two different metal strips bonded together.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Máy sấy tự sinh ra gió nóng? Không: quạt hút không khí có sẵn trong phòng qua lưới sau rồi đẩy qua dây nung.', 'Does a dryer create hot air from nothing? No: the fan pulls room air through the rear mesh past the coil.') },
          {
            type: 'check',
            question: mc('p8ms-c1', 'explain',
              q('Giả sử hai máy sấy cùng loại, cùng nấc nóng; máy trái quạt yếu nên gió ra chỉ bằng một nửa máy phải; gió máy trái nóng hơn hẳn. Vì sao?',
                'Suppose two identical dryers run on the same heat setting; the left fan is weak, pushing half the airflow, and its air comes out much hotter. Why?'),
              [
                [q('Quạt yếu làm dòng điện chạy vào dây nung máy trái tự tăng gấp đôi máy phải', 'The weak fan doubles the electric current flowing into the left heating coil'),
                  q('Hai máy cùng loại, cùng nấc. Vậy mỗi giây dây nung hai bên toả nhiệt có khác nhau không?', 'Same model, same setting. So does the heat given off each second differ?')],
                [q('Cùng lượng nhiệt dây nung toả ra nhưng chia cho ít gió hơn nên gió nóng hơn', 'The same coil heat warms a smaller flow of air, raising its temperature higher'),
                  q('Không khí đi qua chậm và ít hơn nên mỗi phần khí nhận nhiều nhiệt hơn từ dây nung.', 'Slower, smaller airflow stays near the coil longer and absorbs more heat per litre.'), true],
                [q('Quạt quay chậm tạo ra lực ma sát mạnh với không khí nên làm gió tự nóng thêm', 'The slower fan rubs harder against the air and heats it by friction'),
                  q('Xoa tay chậm lại thì tay nóng hơn hay ít nóng hơn?', 'If you rub your hands more slowly, do they get hotter or less hot?')],
                [q('Gió đi chậm nên không khí trong ống tự sinh thêm nhiệt riêng của nó', 'Slow-moving air inside the barrel starts making extra heat of its own'),
                  q('Trong máy, bộ phận nào sinh ra nhiệt: không khí hay dây nung?', 'Inside the dryer, which part makes heat: the air or the wire?')]
              ],
              q('Hai máy cùng nấc nóng nên dây nung toả nhiệt như nhau. Vì máy trái chỉ đẩy nửa lượng gió qua dây nung, mỗi phần không khí nhận nhiều nhiệt hơn nên gió ra nóng hơn hẳn.',
                'Both dryers release the same coil heat. Because the left pushes only half as much air past the coil, each bit of air absorbs more heat and exits much hotter.'),
              { svg: figC1, alt: q('Máy trái quạt yếu gió nóng hơn máy phải cùng nấc nóng, hỏi vì sao gió máy trái nóng hơn.', 'Left dryer has weak airflow and hotter air than right dryer on same setting, asking why.') })
          },
          {
            type: 'chain',
            title: q('Số đo thật từ các thử nghiệm máy sấy tóc', 'Measured figures from hair dryer tests'),
            items: [
              { svg: figRealNum, alt: q('Phần lớn máy sấy tóc gia đình dùng công suất từ 1 000 đến 2 000 W.', 'Most household hair dryers draw between 1 000 and 2 000 W of power.'),
                text: q('Phần lớn máy sấy gia đình dùng công suất từ 1 000 đến 2 000 W.', 'Most household hair dryers draw between 1 000 and 2 000 W.') },
              { svg: figRealNum, alt: q('Thử nghiệm ở Nhật: miệng máy lưới đầy bụi lên 132,7 °C, chùi sạch lưới còn 97,6 °C.', 'Japanese test: dusty grille nozzle reached 132.7 °C, while cleaning it dropped to 97.6 °C.'),
                text: q('Thử nghiệm thực tế: máy lưới đầy bụi lên 132,7 °C, chùi sạch lưới chỉ còn 97,6 °C.', 'In a real test, a dusty grille hit 132.7 °C, whereas cleaning it dropped it to 97.6 °C.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Quạt chỉ để thổi cho tóc bay? Không: quạt hút không khí phòng rồi đẩy liên tục qua dây nung.', 'Is the fan only to blow hair around? No: it drives continuous room airflow past the heating coil.') },
          {
            type: 'check',
            question: mc('p8ms-c2', 'real-world',
              q('Giả sử mỗi lần sấy vài phút là máy tự tắt, để nguội lại chạy, lưới sau phủ lớp bụi tóc. Làm gì hợp nhất?',
                'Suppose a dryer shuts off after a few minutes, runs again once cool, and its rear mesh is coated with dust and hair. What is best?'),
              [
                [q('Rút điện ngay, chờ máy nguội hẳn rồi chùi sạch lớp bụi tóc trên lưới sau', 'Unplug it, let it cool fully, and clean the dust and hair off the mesh'),
                  q('Chùi sạch lưới sau khi rút điện và chờ nguội giúp gió vào thông thoáng để máy không quá nóng.', 'Unplugging, cooling, and cleaning the mesh restores airflow so the dryer stops overheating.'), true],
                [q('Cắm sang ổ điện khác trong nhà rồi bật sấy tiếp ngay cho kịp giờ đi học', 'Plug it into another wall outlet and keep drying right away to save time'),
                  q('Đổi ổ cắm có làm sạch lớp bụi tóc đang che lưới hút gió phía sau máy không?', 'Does changing wall outlets clear the hair and dust blocking the rear intake mesh?')],
                [q('Bật luôn nấc nóng cao nhất để tóc mau khô hơn trước khi máy kịp tự tắt', 'Switch to maximum heat so hair dries faster before the dryer shuts itself off'),
                  q('Bật nấc nóng cao nhất khi lưới sau đang bám đầy bụi sẽ làm máy nguội đi hay nóng vọt hơn?', 'Turning heat to maximum with a clogged grille—does that cool the barrel or overheat it faster?')],
                [q('Lấy chiếc khăn mỏng quấn kín quanh lưới phía sau để bụi không bám thêm vào', 'Wrap a thin towel tightly around the rear mesh so no more dust gets in'),
                  q('Quấn khăn quanh lưới phía sau sẽ giúp không khí phòng vào máy dễ hơn hay bịt kín thêm?', 'Wrapping a towel around the intake—does that let room air in or block it even more?')]
              ],
              q('Lớp bụi tóc bít lưới sau làm gió yếu đi khiến ống máy quá nóng và công tắc tự ngắt. Cách an toàn, hợp nhất là rút điện, chờ nguội hẳn rồi chùi sạch lưới.',
                'Dust and hair choke the intake, weakening airflow until the barrel overheats and trips off. The safest fix is unplugging, letting it cool, and cleaning the mesh.'),
              { svg: figC2, alt: q('Máy sấy lưới sau bám bụi tóc, hay tự tắt giữa chừng, hỏi làm cách nào hợp nhất.', 'Hair dryer with dusty rear grille shutting off repeatedly, asking which fix works best.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không dùng máy sấy gần bồn, chậu nước hay tay ướt; rớt nước không thò tay lấy, gọi người lớn ngắt điện; không che lưới hay tháo máy.', 'Never use near sinks, tubs, or with wet hands; if dropped in water, do not grab it—call an adult to cut power; never block mesh or open it.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: tác dụng nhiệt, quạt đẩy gió, tấm cách điện, công tắc hai kim loại.', 'Summary of four points: heating effect, fan pushes air, insulator plate, two-metal switch.') },
        keyPoints: [
          { svg: figWire, alt: altWire, text: q('Dòng điện làm dây nung nóng đỏ trên tấm đỡ cách điện.', 'Electric current heats the coil red-hot on an insulating plate.') },
          { svg: figInside, alt: altInside, text: q('Quạt hút khí phòng qua lưới sau đẩy nhiệt ra miệng máy.', 'The fan pulls room air through the rear mesh to carry heat out.') },
          { svg: figSwitch, alt: altSwitch, text: q('Công tắc hai kim loại tự ngắt điện khi ống máy quá nóng.', 'A two-metal strip switch cuts power if the barrel overheats.') },
          { svg: figRealNum, alt: q('Thử nghiệm cho thấy chùi sạch lưới giúp giảm nhiệt miệng gió rõ rệt.', 'Tests show cleaning a dusty grille drops nozzle temperature sharply.'),
            text: q('Giữ lưới sạch, tránh xa nước và không tự tháo máy sấy.', 'Keep the mesh clean, stay away from water, and never open the dryer.') }
        ],
        links: [
          { lesson: 'p8-current-effects', note: q('Nối Tác dụng của dòng điện: dây nung nóng đỏ nhờ tác dụng nhiệt của dòng điện.', 'Links to Effects of electric current: the coil glows hot via the heating effect.') },
          { lesson: 'p8-thermal-expansion', note: q('Nối Nở vì nhiệt: hai lá kim loại nở khác nhau giúp công tắc tự ngắt khi quá nóng.', 'Links to Thermal expansion: unequal metal expansion bends the cutoff switch when overheated.') }
        ]
      },

      practice: {
        questions: [
          mc('p8ms-p1', 'connect',
            q('Nối Nở vì nhiệt: giả sử công tắc trong máy là hai lá kim loại dán chặt, lá dưới nở nhiều hơn lá trên; khi máy quá nóng, thanh ấy cong về phía nào và mạch ra sao?',
              'Link to Thermal expansion: suppose the switch has two bonded metal strips where the bottom expands more than the top; when overheated, which way does it bend and what happens to the circuit?'),
            [
              [q('Cong xuống về phía lá dưới, ép tiếp điểm đóng chặt hơn nên mạch vẫn kín', 'Bends downward toward the bottom strip, pressing contacts tighter so circuit stays closed'),
                q('Lá dưới dài ra nhiều hơn lá trên thì mặt ngoài đường cong phải nằm ở phía lá nào?', 'If the bottom strip lengthens more than the top, which side becomes the longer outside of the curve?')],
              [q('Giữ thẳng hoàn toàn vì hai lá kim loại dán chặt vào nhau triệt tiêu hết độ nở', 'Stays completely straight because bonding two metals cancels out all expansion'),
                q('Hai lá dán chặt nhưng dài ra khác nhau — một thanh có thể vừa giữ thẳng vừa có một mặt dài hơn không?', 'Bonded together yet lengthening unequally—can the strip stay straight while one side is longer?')],
              [q('Cong lên về phía lá trên nở ít hơn, tách tiếp điểm làm mạch hở để ngắt điện', 'Bends upward toward the top strip, opening the contacts to cut the circuit'),
                q('Lá dưới dài ra nhiều hơn đẩy thanh cong về phía lá trên, tách tiếp điểm làm hở mạch.', 'The longer bottom strip bends the pair toward the top strip, pulling contacts open.'), true],
              [q('Co ngắn lại cả hai lá, kéo tiếp điểm sát vào nhau nên dòng điện chạy mạnh hơn', 'Both strips shrink, pulling the contact tighter so that more current flows'),
                q('Khi bị nung nóng lên, các lá kim loại nở dài ra hay co ngắn lại?', 'When heated up, do metal strips expand longer or shrink shorter?')]
            ],
            q('Khi quá nóng, lá dưới nở dài nhiều hơn lá trên nên cả thanh cong lên về phía lá trên (lá nở ít hơn). Nhờ đó chỗ tiếp xúc tách ra, mạch hở và dòng điện ngừng lại.',
              'When overheated, the bottom strip expands more, bending the pair upward toward the less-expanding top strip. That pulls the contacts apart, opening the circuit to stop current.'),
            { svg: figP1, alt: q('Thanh hai lá kim loại dán chặt, lá dưới nở nhiều hơn lá trên, hỏi cong về đâu và mạch ra sao.', 'Bonded two-metal strip with bottom expanding more than top, asking bend direction and circuit state.') }),
          mc('p8ms-p2', 'find-error',
            q('Bạn Nam nói: "Dây nung nóng đỏ thì dây điện nối ra ổ cắm cũng phải nóng đỏ, vì cùng một dòng điện chạy qua!". Vì sao bạn Nam nhầm?',
              'Nam says: "Since the coil glows red-hot, the power cord to the outlet must glow red too because the same current flows through both!" Why is Nam wrong?'),
            [
              [q('Dây cắm dài hơn dây nung nên dòng điện ở đó loãng ra và yếu hơn trong máy', 'The cord is longer than the coil, so the current spreads out and gets weaker there'),
                q('Dây cắm và dây nung nối liền nhau thành một mạch. Dòng điện hai chỗ có khác nhau không?', 'Cord and coil form one single loop. Could the current differ between them?')],
              [q('Lõi dây cắm cũng nóng đỏ y như dây nung, chỉ là lớp vỏ nhựa dày che mất', 'The cord core glows red like the coil, but thick plastic hides it'),
                q('Lớp nhựa ấy bọc sát một lõi nóng đỏ thì nó còn nguyên được bao lâu?', 'How long would that plastic last wrapped tightly around a red-hot core?')],
              [q('Quạt máy sấy thổi gió mát ngược ra dọc theo sợi dây cắm nên dây luôn lạnh ngắt', 'The dryer fan blows cool air backward down the power cord to keep it ice cold'),
                q('Nhìn hình ở phần Vì sao: gió đi vào chỗ nào, ra chỗ nào?', 'Look at the picture in the Why part: where does the air go in and come out?')],
              [q('Dây cắm lõi đồng to dẫn điện rất tốt nên ít nóng, còn dây nung mảnh nóng đỏ', 'The thick copper cord conducts easily and barely warms, unlike the thin coil'),
                q('Cùng dòng điện, lõi đồng to dẫn điện tốt toả rất ít nhiệt, còn dây nung nickel-chromium mảnh nóng đỏ.', 'With the same current, thick copper conducts well with little heat, whereas thin alloy coil glows red.'), true]
            ],
            q('Cùng một dòng điện chạy qua, nhưng dây cắm có lõi đồng to dẫn điện rất tốt nên chỉ ấm nhẹ. Dây nung làm bằng hợp kim nickel-chromium mảnh hơn nhiều nên toả nhiệt lớn và nóng đỏ.',
              'The same current flows through both, yet the thick copper cord conducts easily and barely warms. The thin nickel-chromium coil converts far more energy into heat and glows red.'),
            { svg: figP2, alt: q('Khung ghi lời bạn Nam nói dây cắm cũng phải nóng đỏ như dây nung, hỏi bạn Nam nhầm ở đâu.', 'Frame quoting Nam saying the power cord must glow red like the coil, asking where Nam is wrong.') }),
          mc('p8ms-p3', 'what-if',
            q('Giả sử đang sấy, quạt đứng hẳn mà dây nung vẫn có điện, công tắc nhiệt chưa kịp ngắt. Chuyện gì xảy ra trong ống trong nửa phút tới, vì sao?',
              'Suppose while drying, the fan stops dead while the coil stays powered and the switch has not tripped yet. What happens inside the barrel in the next half minute, and why?'),
            [
              [q('Ống máy nguội dần ngay lập tức vì không có quạt nên dòng điện không toả nhiệt nữa', 'The barrel cools right away because current stops making heat without the fan'),
                q('Đề nói dây nung còn điện hay hết điện?', 'Does the question say the wire still has current or not?')],
              [q('Nhiệt độ trong ống tăng vọt, dễ chảy vỏ nhựa vì không còn gió mang nhiệt đi', 'Barrel heat spikes and can melt plastic because no airflow carries heat away'),
                q('Không còn quạt đẩy không khí mang nhiệt ra ngoài nên nhiệt dồn lại làm ống nóng vọt.', 'With no fan pushing air to carry heat out, heat piles up inside and spikes temperature.'), true],
              [q('Nhiệt độ trong ống giữ nguyên y như lúc quạt chạy vì dây nung vẫn giữ cùng nấc', 'Barrel temperature stays identical to normal because the coil setting did not change'),
                q('Lúc quạt còn chạy, nhiệt đi ra khỏi ống bằng đường nào? Giờ đường ấy ra sao?', 'While the fan ran, how did heat leave the barrel? What about that path now?')],
              [q('Dây nung tự hạ nhiệt xuống bằng phòng để bảo vệ vỏ nhựa mà không cần ngắt mạch', 'The coil lowers its own temperature to room air to protect plastic without opening the circuit'),
                q('Có bộ phận nào ra lệnh cho dây nung tự nguội không, khi mạch vẫn còn kín?', 'With the circuit still closed, does anything tell the wire to cool itself?')]
            ],
            q('Nhiệt độ trong ống tăng vọt rất nhanh, dễ làm mềm hoặc chảy vỏ nhựa. Lí do là dây nung vẫn liên tục toả nhiệt nhưng quạt đã dừng nên không còn luồng không khí mang nhiệt ra ngoài.',
              'Temperature inside the barrel spikes rapidly and can melt the plastic case. The coil keeps releasing heat while the stopped fan no longer carries that heat away.'),
            { svg: figP3, alt: q('Máy sấy tóc quạt đứng hẳn nhưng dây nung vẫn đỏ rực, hỏi chuyện gì xảy ra trong nửa phút tới.', 'Hair dryer with stopped fan and glowing coil, asking what happens over the next 30 s.') }),
          {
            id: 'p8ms-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử máy sấy 1 200 W (mỗi giây dùng 1 200 J); quạt dùng 50 W, phần còn lại dây nung biến thành nhiệt. Sấy 4 phút thì dây nung toả bao nhiêu kJ?',
              'Suppose a 1 200 W dryer uses 1 200 J per second; the fan uses 50 W and the rest becomes coil heat. How many kJ does the coil release in 4 min?'
            ),
            figure: { svg: figP4, alt: q('Khung ghi máy 1 200 W, quạt 50 W, sấy 4 phút, hỏi dây nung toả mấy kJ.', 'Box showing 1 200 W dryer, 50 W fan, 4 min run, asking kJ from coil.') },
            answer: 276, tolerance: 0, unit: q('kJ', 'kJ'),
            commonErrors: [
              { value: 288, feedback: q('Con tính cả 50 W của quạt rồi; đề chỉ hỏi phần nhiệt do dây nung toả ra thôi nhé?', 'You included the 50 W fan power; remember to subtract it for coil heat only?') },
              { value: 4.6, feedback: q('Con nhân thẳng 4 phút mà quên đổi 4 phút ra giây trước khi nhân với số J mỗi giây nhé?', 'You multiplied by 4 min directly without converting 4 min into seconds first?') },
              { value: 276000, feedback: q('Con tính đúng số jun (J) rồi, nhưng đề hỏi bao nhiêu ki-lô-jun (kJ) — cần đổi đơn vị nhé?', 'You got the right joules (J), yet the question asks for kilojoules (kJ)—convert the unit?') }
            ],
            wrongFeedback: q('Kiểm lại ba bước: trừ phần quạt để ra số J dây nung toả mỗi giây, đổi 4 phút ra giây rồi nhân, xong đổi J ra kJ nhé?', 'Recheck three steps: subtract fan power for coil J/s, convert 4 min to seconds and multiply, then convert J to kJ?'),
            hint: q('Mỗi giây dây nung toả bao nhiêu J? 4 phút bằng bao nhiêu giây? Đổi từ J sang kJ chia cho mấy?', 'How many J/s does the coil release? How many seconds in 4 min? What do you divide by to get kJ?'),
            explain: q('Dây nung dùng 1 200 − 50 = 1 150 J mỗi giây. Sấy 4 phút = 240 giây nên toả 1 150 × 240 = 276 000 J = 276 kJ.',
              'The coil uses 1 200 − 50 = 1 150 J per second. Running 4 min = 240 s releases 1 150 × 240 = 276 000 J = 276 kJ.')
          },
          {
            id: 'p8ms-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng diễn ra khi máy sấy tóc bị quá nóng rồi tự phục hồi.',
              'Put the 5 stages when a hair dryer overheats and recovers in order.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 linked by arrows for ordering five stages.') },
            items: [
              { text: q('Lưới phía sau bị bịt, luồng gió qua ống yếu đi', 'The rear mesh clogs and airflow through the barrel weakens') },
              { text: q('Không khí trong ống máy nóng lên quá mức', 'Air inside the dryer barrel heats up past the safe limit') },
              { text: q('Thanh hai kim loại nóng theo và cong lại', 'The bimetallic strip heats up and bends') },
              { text: q('Chỗ tiếp xúc hở ra, dòng điện ngừng chạy', 'The contacts open and electric current stops') },
              { text: q('Ống máy nguội dần, thanh hai kim loại thẳng lại', 'The barrel cools down and the strip straightens again') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Lưới bịt làm gió yếu -> ống nóng quá mức -> thanh hai kim loại cong -> tiếp xúc hở, ngắt điện -> ống nguội, thanh thẳng lại.',
              'Mesh clogs -> barrel overheats -> bimetallic strip bends -> contacts open cutting current -> barrel cools and strip straightens.')
          },
          mc('p8ms-p6', 'real-world',
            q('Bảng bốn máy sấy giả sử: nhà con cần gió cách miệng một gang không quá 60 °C và sấy khô trong không quá 12 phút. Chọn máy nào?',
              'Table of four supposed dryers: your home wants air one handspan out ≤ 60 °C and drying time ≤ 12 min. Which dryer fits?'),
            [
              [q('Máy A, vì sấy khô trong 5 phút là nhanh nhất trong cả bảng', 'Dryer A, drying hair in 5 min, the fastest in the table'),
                q('Máy A sấy nhanh 5 phút nhưng gió tới 82 °C có nằm trong mức không quá 60 °C không?', 'Dryer A dries in 5 min, yet is 82 °C air within the 60 °C limit?')],
              [q('Máy B, vì nhiệt độ gió 41 °C là dịu nhất trong cả bảng', 'Dryer B, giving the gentlest 41 °C air in the whole table'),
                q('Máy B gió dịu 41 °C nhưng mất tới 22 phút có nằm trong mức không quá 12 phút không?', 'Dryer B is gentle at 41 °C, yet does 22 min meet the 12 min limit?')],
              [q('Máy C, gió 55 °C và sấy khô trong 9 phút, đạt cả hai mức', 'Dryer C, 55 °C air and 9 min drying, meeting both limits'),
                q('Máy C đạt đồng thời hai điều kiện: gió 55 °C (≤ 60 °C) và sấy khô 9 phút (≤ 12 phút).', 'Dryer C passes both limits: 55 °C air (≤ 60 °C) and 9 min drying (≤ 12 min).'), true],
              [q('Máy D, gió 68 °C và sấy khô hết 14 phút, nằm giữa bảng', 'Dryer D, 68 °C air and 14 min drying, near the middle'),
                q('So 68 °C với mốc 60 °C và 14 phút với mốc 12 phút xem máy D có đạt mức nào không?', 'Compare 68 °C against 60 °C and 14 min against 12 min—does Dryer D pass either?')]
            ],
            q('Chỉ máy C đạt cả hai điều kiện: gió 55 °C (≤ 60 °C) và sấy khô 9 phút (≤ 12 phút). Máy A quá nóng (82 °C), máy B quá lâu (22 phút), máy D trượt cả hai.',
              'Only Dryer C passes both limits: 55 °C air (≤ 60 °C) and 9 min drying (≤ 12 min). A is too hot (82 °C), B is too slow (22 min), and D fails both.'),
            { svg: figP6, alt: q('Bảng bốn máy sấy giả sử: A 82 °C và 5 phút; B 41 và 22; C 55 và 9; D 68 và 14.', 'Table of four supposed dryers: A 82 °C and 5 min; B 41 and 22; C 55 and 9; D 68 and 14.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử về máy sấy ở tiệm thú cưng, phép thử lưới bít và lời em nhỏ khi máy tự tắt.',
          'Three supposed cases on a pet-shop dryer, a blocked-mesh fair test, and a sibling’s remark.'
        ),
        questions: [
          mc('p8ms-a1', 'real-world',
            q('Giả sử hai máy sấy cùng loại mua cùng ngày; máy ở phòng con vẫn tốt, máy ở tiệm thú cưng cứ 5 phút lại tự tắt, để 10 phút lại chạy. Nghi gì trước và kiểm sao?',
              'Suppose two identical dryers bought together differ: the bedroom one runs fine, while the pet-shop one shuts off every 5 min and restarts after 10 min. What to suspect and test?'),
            [
              [q('Nghi lông bít lưới làm gió yếu; rút điện, chờ nguội, chùi lưới rồi bấm giờ chạy vài lần, so với máy kia cùng phòng', 'Suspect pet hair clogged the mesh; unplug, cool, clean it, time runs repeatedly, and compare with the other dryer in one room'),
                q('Chùi sạch lưới rồi bấm giờ lặp lại nhiều lần và so với máy còn lại trong cùng phòng kiểm trực tiếp giả thuyết.', 'Cleaning the mesh, timing repeated runs, and comparing both dryers in the same room tests the cause directly.'), true],
              [q('Nghi điện ở tiệm mạnh hơn; đem cả hai máy về phòng con, bật thử mỗi máy một phút rồi kết luận ngay', 'Suspect stronger mains at the shop; bring both dryers to one room, run each for one minute and decide'),
                q('Máy ở tiệm chạy được 5 phút mới tắt. Thử một phút thì thấy được gì?', 'The shop dryer runs 5 minutes before it stops. What would one minute show?')],
              [q('Nghi máy ở tiệm đã quá cũ; mua máy mới cùng loại thay vào rồi chờ xem vài tháng sau nó có tự tắt không', 'Suspect the shop dryer is too old; replace it with a new one and wait months to see if it shuts off'),
                q('Đề nói hai máy mua ngày nào? Vậy máy nào cũ hơn?', 'When were the two dryers bought? So which one is older?')],
              [q('Nghi phòng ở tiệm nóng hơn; mở quạt trần cho mát, đồng thời chùi máy và đổi nấc, rồi xem còn tắt không', 'Suspect a hotter shop room; turn on a ceiling fan, clean the dryer and change the setting all at once'),
                q('Đổi ba thứ cùng lúc mà máy hết tắt thì con biết là nhờ thứ nào?', 'If three things change at once and it stops failing, which one did it?')]
            ],
            q('Nên nghi lông thú cưng bít lưới sau làm gió yếu nên máy nóng nhanh và tự ngắt. Kiểm bằng cách rút điện, chờ nguội, chùi sạch lưới rồi bấm giờ xem chạy được bao lâu, lặp vài lần và so với máy kia trong cùng phòng.',
              'Suspect pet hair clogged the rear mesh, slowing airflow until it overheats and shuts off. Unplug, cool, clean the mesh, time repeated runs, and compare with the bedroom dryer in the same room.'),
            { svg: figA1, alt: q('Trái: máy ở phòng chạy tốt; phải: máy ở tiệm thú cưng bám bụi lông cứ 5 phút tự tắt, hỏi nghi gì và kiểm sao.', 'Left: bedroom dryer fine; right: pet-shop dryer with clogged mesh shutting off every 5 min, asking what to suspect and test.') }),
          mc('p8ms-a2', 'real-world',
            q('Giả sử một nhóm muốn biết lưới bám bụi có làm gió ra nóng hơn không, người lớn cầm và chùi máy. Bày thử sao cho công bằng?',
              'Suppose a group wants to test if a dusty mesh makes outlet air hotter, with an adult holding and cleaning the dryer. How should they run a fair test?'),
            [
              [q('Dùng hai máy sấy của hai hãng khác nhau, đặt nhiệt kế ở hai khoảng cách khác nhau rồi đo một lần duy nhất', 'Use two dryers from different brands, hold the thermometer at different distances, and measure once'),
                q('Đổi cả máy lẫn khoảng cách đo thì làm sao biết nhiệt độ thay đổi là do bụi ở lưới?', 'Changing both the dryer and measurement distance hides whether dust on the mesh caused the change.')],
              [q('Lúc lưới đã chùi sạch thì chạy một phút, lúc lưới còn bám bụi thì chạy bốn phút rồi so hai số đo được với nhau', 'Run one minute with the mesh cleaned and four minutes with the mesh dusty, then compare the two readings'),
                q('Chạy lâu hơn thì gió có nóng thêm không? Vậy khác nhau là do bụi hay do thời gian?', 'Could longer running heat the air more? So is the difference due to dust or time?')],
              [q('Một lần đo ở phòng điều hoà lạnh bật nấc gió mát, lần sau đo ngoài sân nắng bật nấc nóng cao rồi so hai số', 'Measure once on cool air in an air-conditioned room and next on high heat in a sunny yard'),
                q('Đổi cả nhiệt độ phòng lẫn nấc nóng thì phép so sánh ảnh hưởng của lưới bị bít có còn công bằng không?', 'Changing room temperature and heat setting breaks a fair test of mesh blockage.')],
              [q('Cùng máy, cùng nấc, cùng phòng, nhiệt kế cùng chỗ, chạy cùng giây; đo trước và sau khi chùi bụi lưới; lặp nhiều lần, chờ nguội', 'Same dryer, setting, room, probe distance, and seconds; measure before and after cleaning the mesh; repeat, cooling between'),
                q('Giữ cố định máy, nấc, phòng, vị trí đo và thời gian, chỉ khác lưới bám bụi hay đã chùi sạch, lặp lại và chờ nguội là công bằng, an toàn.', 'Fixing dryer, setting, room, distance and time while changing only dusty versus cleaned mesh, with cooling between repeats, is fair and safe.'), true]
            ],
            q('Cách thử công bằng và an toàn là dùng cùng một máy, cùng nấc, cùng phòng, đặt nhiệt kế cùng khoảng cách, chạy cùng số giây; chỉ khác một bên lưới còn bụi, một bên người lớn đã rút điện chùi sạch; lặp lại và chờ nguội. Không phủ vải lên lưới vì dễ cháy.',
              'A fair, safe test uses one dryer, setting, room, probe distance, and run time, changing only whether the mesh is dusty or cleaned by an adult with the plug out. Repeat and cool between runs. Never cover the mesh with cloth: it is a fire risk.'),
            { svg: figA2, alt: q('Hai khung trung tính mức A và mức B, hỏi bày thử công bằng đo ảnh hưởng lưới bị bít ra sao.', 'Two neutral frames level A and level B, asking how to set up a fair blocked-mesh test.') }),
          {
            id: 'p8ms-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Em nhỏ nói: "Máy sấy tự tắt là hư rồi, quăng đi mua cái mới!". Con trả lời em thế nào?',
              'A younger sibling says: "The dryer shut itself off so it is broken—throw it away and buy a new one!" How do you reply?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi lời em nhỏ nói máy sấy tự tắt là hư rồi quăng đi mua mới, hỏi con trả lời sao.', 'Neutral frame quoting sibling saying auto-shutoff means it broke and to throw it away, asking how you reply.') },
            points: [
              q('Chưa chắc hư: công tắc hai kim loại trong máy tự ngắt điện để tránh quá nóng.', 'Not necessarily broken: a two-metal switch cuts power to prevent overheating.'),
              q('Rút điện chờ máy nguội hẳn và kiểm tra chùi sạch bụi tóc ở lưới phía sau.', 'Unplug, let it cool fully, and clean dust or hair off the rear mesh.'),
              q('Sau đó cắm thử lại; nếu vẫn lỗi thì nhờ người lớn kiểm tra, không tự tháo máy.', 'Try plugging it in again; if still faulty, let an adult check—never open it yourself.')
            ],
            model: q(
              'Chưa hư đâu em: bên trong máy có công tắc hai kim loại tự ngắt điện khi quá nóng để bảo vệ máy. Mình rút điện, chờ nguội hẳn rồi chùi sạch bụi ở lưới phía sau; cắm lại thường chạy bình thường, còn nếu vẫn tắt thì nhờ người lớn xem chứ đừng vứt vội.',
              'It is probably not broken: a two-metal switch inside cuts power to protect it from overheating. Unplug it, let it cool fully, and clean dust off the rear mesh; it usually runs fine again, and if not, let an adult check before tossing it.'
            ),
            explain: q('Câu trả lời cần giải thích: tự tắt thường do công tắc nhiệt bảo vệ máy khi quá nóng; rút điện chờ nguội, chùi sạch lưới sau rồi thử lại, không tự tháo máy.',
              'A good reply explains auto-shutoff is usually the heat switch protecting the dryer; unplug, cool, clean the rear mesh and retest, never opening the casing.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà: xem người lớn sấy tóc, đứng cách xa ổ điện; đưa bàn tay cách miệng máy 2 gang rồi 4 gang ở nấc nhẹ, mỗi chỗ 3 giây, làm 3 lần; viết 2 câu nói chỗ nào ấm hơn và vì sao.',
          'At-home task: watch an adult dry hair while staying far from the outlet; hold your hand 2 handspans then 4 handspans from the nozzle on low heat for 3 s each, repeat 3 times, and write 2 sentences on which spot feels warmer and why.'
        )
      },

      review: {
        cards: [
          { id: 'p8ms-r1', front: q('Bộ phận nào làm không khí trong máy sấy nóng lên và dựa vào tác dụng nào của dòng điện?', 'Which part warms the air in a hair dryer, and which effect of current does it use?'),
            back: q('Dây nung nickel pha chromium quấn trên tấm cách điện, nóng đỏ nhờ tác dụng nhiệt của dòng điện.', 'A nickel-chromium heating wire on an insulating plate, glowing hot via the heating effect of current.') },
          { id: 'p8ms-r2', front: q('Vì sao dây nung bên trong nóng đỏ rực nhưng vỏ nhựa máy sấy không bị chảy?', 'Why does the plastic hair dryer case not melt even though the coil glows red-hot?'),
            back: q('Dây nung đặt trên tấm cách điện và quạt liên tục đẩy không khí phòng mang nhiệt ra miệng máy.', 'The coil sits on an insulating plate while the fan continuously blows room air to carry heat out.') },
          { id: 'p8ms-r3', front: q('Công tắc hai lá kim loại bên trong máy sấy hoạt động ra sao khi máy quá nóng?', 'How does the two-metal strip switch inside a hair dryer act when overheated?'),
            back: q('Hai lá nở khác nhau làm thanh cong về phía lá nở ít, tách tiếp điểm làm hở mạch để ngắt điện.', 'Unequal expansion bends the strip toward the less-expanding metal, opening contacts to cut power.') },
          { id: 'p8ms-r4', front: q('Vì sao cùng một dòng điện chạy qua nhưng dây cắm bằng đồng không nóng đỏ như dây nung?', 'Why does the copper power cord not glow red like the coil despite carrying the same current?'),
            back: q('Dây cắm có lõi đồng to dẫn điện rất tốt nên ít toả nhiệt, còn dây nung hợp kim mảnh nóng đỏ.', 'Thick copper conducts easily with little heat, whereas the thin alloy coil heats up red-hot.') },
          { id: 'p8ms-r5', front: q('Cần giữ thói quen an toàn nào khi dùng và chăm sóc máy sấy tóc ở nhà?', 'What safety habits should you follow when using and caring for a hair dryer at home?'),
            back: q('Tránh xa nước và tay ướt, không che lưới sau, rút điện chờ nguội mới chùi bụi lưới, không tự tháo máy.', 'Stay away from water and wet hands, never block the mesh, unplug and cool before cleaning dust, never open it.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
