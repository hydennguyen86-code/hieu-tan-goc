/* Lesson: p8-vacuum-cleaner — Máy hút bụi: ai đẩy bụi chui vào ống? /
 * The vacuum cleaner: what pushes the dust into the hose?
 * Bài mở rộng phần Áp suất chất khí (KHTN 8).
 *
 * Kĩ năng đo:
 * - p8-hb-why: p8hb-c1 p8hb-p1 p8hb-p2 p8hb-p3 p8hb-a1
 * - p8-hb-act: p8hb-c2 p8hb-p4 p8hb-p5 p8hb-p6 p8hb-a2 p8hb-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; mục [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Louis Bloomfield, How Everything Works, https://howeverythingworks.org/supplements/vacuum_cleaners.pdf [trích]:
 *   quạt làm áp suất trong ống hạ xuống, không khí ngoài ùa vào; gió nhanh cuốn bụi; đầu hẹp làm sạch kĩ hơn đầu rộng; lọc bịt dần thì gió yếu.
 * - HowStuffWorks, https://home.howstuffworks.com/vacuum-cleaner.htm [trích]:
 *   thứ tự động cơ, quạt, chênh áp, gió vào; túi lọc giữ bụi; bụi đầy thì gió bị cản nhiều hơn.
 * - Heitbrink và Santalla-Elias 2009, https://pubmed.ncbi.nlm.nih.gov/19360515/ [trích]:
 *   máy dùng túi (cho thợ xây), khi đựng nhiều bụi vữa (15,9 kg), lượng gió giảm từ 2,3 xuống còn 0,85 m³/phút.
 * - Wikipedia tiếng Anh, https://en.wikipedia.org/wiki/Vacuum_cleaner [trích, ghi chú thiếu nguồn]:
 *   máy gia đình tạo chênh lệch chừng 20 kPa so với khoảng 100 kPa của khí quyển.
 * - How It Works, https://www.youtube.com/watch?v=ckMM7vPCboc [xem]:
 *   không khí ngoài đẩy bụi vào; ngoài khoảng 100 kPa, trong khoảng 80 kPa; nhấc vòi lên thì yếu; bịt ống thì áp suất tụt mà gió không chảy; chân không không hút được.
 * - eSpares, https://www.youtube.com/watch?v=UxLn2PW7iEg [xem]:
 *   quạt giảm áp suất trong máy, không khí ngoài đẩy vào qua ống; túi giữ bụi, không khí đi qua.
 * - Kiến thức chung: ống mềm bị rách giữa thân làm mất chênh áp ở đầu hút; trên Mặt Trăng không có khí quyển nên máy không tạo được luồng khí đẩy bụi.
 *
 * Quy ước số liệu: mọi con số trong câu hỏi (trừ số đo thật có nguồn ở trên) đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', BODY = '#e2e8f0', FLOOR = '#cbd5e1', AIR = '#3b82f6',
    DUST = '#92400e', AMBER = '#f59e0b';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (Pa|kPa|N|m²|m³|dB|cm|mm|kg|phút|giây|lần|câu|hạt|mảnh)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (Pa|kPa|N|m²|m³|dB|cm|mm|kg|min|seconds?|times?|sentences?|grains?|sheets?)(?![a-z²³])/g, '$1\u00a0$2');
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
  function path(d, stroke, sw, extra) {
    return '<path d="' + d + '" fill="none" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) + '"' + (extra || '') + '/>';
  }
  function dot(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.3) + '"' : '') + '/>';
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || AIR, w || 3.6); }

  /* Full-width cross-section vacuum LEFT->RIGHT: nozzle -> hose -> bin -> filter -> fan/motor -> exhaust */
  function vacBox(x, y, w, h, opts) {
    opts = opts || {};
    var fy = y + h - 16;
    var s = rect(x, y, w, h, '#f8fafc', LINE, 1.6, 8);
    s += rect(x + 1, fy, w - 2, 15, FLOOR, null);
    var bx = x + Math.round(w * 0.36), bw = Math.round(w * 0.5), by = y + Math.round(h * 0.24), bh = Math.round(h * 0.54);
    var nx = x + Math.round(w * 0.06), ny = opts.lifted ? fy - 34 : fy - 10;
    s += rect(nx, ny, 24, 9, '#64748b', INK, 1.3, 2);
    s += path('M' + (nx + 12) + ',' + ny + ' Q' + (nx + 14) + ',' + (by + bh * 0.45) + ' ' + bx + ',' + (by + bh * 0.45), '#64748b', 8);
    s += path('M' + (nx + 12) + ',' + ny + ' Q' + (nx + 14) + ',' + (by + bh * 0.45) + ' ' + bx + ',' + (by + bh * 0.45), '#f1f5f9', 4.6);
    if (opts.tear) {
      var tx = Math.round((nx + 12 + bx) / 2), ty = Math.round(by + bh * 0.45);
      s += dot(tx, ty, 5.5, '#f8fafc', RED, 1.8);
    }
    if (opts.clog) {
      var cx = Math.round((nx + 12 + bx) / 2), cy = Math.round(by + bh * 0.45);
      s += dot(cx, cy, 4.5, DUST, INK, 1.2);
    }
    /* body */
    s += rect(bx, by, bw, bh, BODY, INK, 1.6, 10);
    var fx = bx + Math.round(bw * 0.46);
    /* bin left of filter */
    s += rect(bx + 5, by + 6, fx - bx - 8, bh - 12, '#ffffff', SLATE, 1.1, 4);
    /* dust dots strictly BEFORE filter */
    var dustN = opts.fullDust ? 9 : opts.empty ? 0 : 4;
    for (var i = 0; i < dustN; i++) {
      s += dot(bx + 12 + (i % 3) * 14, by + bh - 14 - Math.floor(i / 3) * 9, 2.3, DUST, null);
    }
    /* sparse air dots inside bin (never empty) */
    s += dot(bx + 18, by + 16, 2, AIR, null) + dot(fx - 14, by + 22, 2, AIR, null);
    /* dense outside air dots */
    [[x + 12, y + 26], [x + 24, y + 36], [x + 16, y + 50], [x + 48, y + 24], [x + 62, y + 34]].forEach(function (p) {
      s += dot(p[0], p[1], 2, AIR, null);
    });
    /* filter (thick hatch) */
    s += rect(fx, by + 6, 9, bh - 12, opts.dirtyFilter ? '#94a3b8' : '#e2e8f0', INK, 1.5, 2);
    for (var ly = by + 12; ly < by + bh - 8; ly += 9) s += path('M' + fx + ',' + ly + ' L' + (fx + 9) + ',' + (ly - 5), INK, 1.1);
    /* fan & motor strictly RIGHT of filter */
    var fanX = fx + 18;
    s += path('M' + fanX + ',' + (by + 10) + ' V' + (by + bh - 10), INK, 2.8) + dot(fanX, by + Math.round(bh / 2), 4, AMBER, INK, 1.1);
    s += rect(fanX + 8, by + 14, Math.max(20, bx + bw - fanX - 14), bh - 28, '#cbd5e1', INK, 1.3, 4);
    /* exhaust on right */
    s += rect(bx + bw, by + Math.round(bh * 0.28), 10, Math.round(bh * 0.44), '#64748b', INK, 1.3, 2);
    /* airflow arrows LEFT->RIGHT */
    if (opts.flow !== false) {
      s += go(bx - 22, by + Math.round(bh * 0.45), bx - 2, by + Math.round(bh * 0.45), AIR, 3);
      s += go(bx + bw + 12, by + Math.round(bh * 0.5), Math.min(x + w - 8, bx + bw + 34), by + Math.round(bh * 0.5), AIR, 3);
    }
    if (opts.crumbs) {
      s += dot(nx + 4, fy - 2, 2.4, DUST, null) + dot(nx + 14, fy - 2, 2.4, DUST, null) + dot(nx + 24, fy - 2, 2.4, DUST, null);
    }
    return s;
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    vacBox(14, 16, 174, 144, { crumbs: true, flow: true }) +
    vacBox(212, 16, 174, 144, { fullDust: true, dirtyFilter: true, crumbs: true, flow: false }) +
    lab(101, 192, 'đầu: vụn bay', 'start: lifts', BLUE, 22) +
    lab(299, 192, 'sau: nằm trơ', 'later: stays', RED, 22) +
    same(200, 238, '?', RED, 26),
    252
  );

  var figParts = card(
    vacBox(18, 16, 364, 142, { flow: true }) +
    lab(104, 192, 'ống → thùng', 'hose → bin', INK, 22) +
    lab(296, 192, 'lọc → quạt', 'filter → fan', BLUE, 22),
    236
  );

  var figPush = card(
    vacBox(18, 16, 364, 142, { flow: true }) +
    lab(104, 192, 'ngoài: dày', 'out: high p', BLUE, 22) +
    lab(296, 192, 'trong: thưa', 'in: low p', RED, 22),
    236
  );

  var figGap = card(
    vacBox(14, 16, 174, 140, { crumbs: true, flow: true }) +
    vacBox(212, 16, 174, 140, { lifted: true, crumbs: true, flow: true }) +
    lab(101, 192, 'sát: nhanh', 'close: fast', GREEN, 22) +
    lab(299, 192, 'cao: yếu', 'high: weak', RED, 22),
    236
  );

  var figFilter = card(
    vacBox(18, 16, 364, 142, { flow: true }) +
    lab(200, 194, 'lọc giữ bụi · gió làm mát', 'filter traps · air cools', BLUE, 22),
    236
  );

  /* Exact prompt spec for figRealNum: box 1 y=62 text y=88; box 2 y=130 text y=156; height 206 */
  var figRealNum = card(
    lab(200, 32, 'Số đo thật của máy hút bụi', 'Real vacuum cleaner data', INK, 22) +
    rect(16, 62, 368, 58, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 86, '~100 kPa · chênh ~20 kPa', '~100 kPa · drop ~20 kPa', BLUE, 22) +
    rect(16, 132, 368, 58, '#ffffff', AMBER, 1.8, 10) +
    lab(200, 156, 'bụi vữa: 2,3 → 0,85 m³/ph', 'mortar: 2.3 → 0.85 m³/min', DUST, 22),
    208
  );

  var figSummary = card(
    vacBox(18, 16, 364, 126, { flow: true }) +
    path('M200,154 V246', '#cbd5e1', 2) +
    lab(101, 178, 'quạt hạ áp', 'fan drops p', BLUE, 22) +
    lab(299, 178, 'khí ngoài đẩy', 'air pushes in', GREEN, 22) +
    lab(101, 222, 'khe: nhanh', 'gap: fast', INK, 22) +
    lab(299, 222, 'lọc giữ bụi', 'filter traps', DUST, 22),
    260
  );

  var figC1 = card(
    rect(18, 18, 364, 140, '#f8fafc', LINE, 1.6, 8) +
    rect(19, 126, 362, 31, '#e0f2fe', LINE, 1.2) +
    rect(164, 34, 72, 92, '#cbd5e1', INK, 1.8, 4) +
    dot(190, 74, 2.2, AIR, null) + dot(212, 96, 2.2, AIR, null) +
    dot(138, 123, 3.2, DUST, null) + dot(262, 123, 3.2, DUST, null) +
    lab(200, 198, 'áp thấp mà vụn yên: sao?', 'low p, crumbs still: why?', RED, 22),
    240
  );

  var figC2 = card(
    vacBox(18, 16, 364, 144, { fullDust: true, dirtyFilter: true, crumbs: true, flow: false }) +
    lab(200, 198, 'kêu to, vụn trơ: làm gì?', 'loud, no lift: do first?', RED, 22),
    240
  );

  var figP1 = card(
    rect(24, 18, 156, 146, '#ffffff', LINE, 1.6, 10) +
    dot(102, 64, 17, '#e2e8f0', INK, 2) +
    lab(102, 130, 'miệng S', 'area S', INK, 22) +
    rect(220, 18, 156, 146, '#ffffff', LINE, 1.6, 10) +
    dot(298, 64, 30, '#e2e8f0', INK, 2) +
    lab(298, 130, 'miệng 3S', 'area 3S', INK, 22) +
    lab(200, 204, 'giữ ván nặng hơn: nào?', 'holds heavier board?', RED, 22),
    246
  );

  var figP2 = card(
    rect(20, 18, 360, 136, '#ffffff', LINE, 1.8, 12) +
    lab(200, 52, 'Trong máy là chân không,', 'Inside is a full vacuum,', INK, 22) +
    lab(200, 106, 'nên bụi bị kéo vào?', 'so dust is pulled in?', INK, 22) +
    lab(200, 192, 'Tú nhầm ở đâu?', 'Where is Tu wrong?', RED, 22),
    236
  );

  var figP3 = card(
    vacBox(18, 16, 364, 144, { tear: true, crumbs: true, flow: true }) +
    lab(200, 198, 'ống rách giữa: đầu hút?', 'torn hose: nozzle?', RED, 22),
    240
  );

  var figP4 = card(
    rect(18, 18, 364, 140, '#f8fafc', LINE, 1.6, 8) +
    rect(136, 30, 144, 88, '#cbd5e1', INK, 1.8, 4) +
    rect(126, 118, 164, 14, '#93c5fd', BLUE, 1.8, 3) +
    lab(208, 74, '80 000 Pa', '80 000 Pa', BLUE, 22) +
    lab(76, 74, '100 000', '100 000', INK, 22) +
    lab(200, 196, 'S = 0,0008 m² · F = ? N', 'S = 0.0008 m² · F = ? N', RED, 22),
    238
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
      ['A', '2,5', '2.5', '85'],
      ['B', '0,8', '0.8', '60'],
      ['C', '2,0', '2.0', '68'],
      ['D', '1,2', '1.2', '78']
    ];
    var s = lab(56, 28, 'Máy', 'Unit', SLATE, 22) +
      lab(178, 28, 'm³/phút', 'm³/min', SLATE, 22) +
      lab(318, 28, 'Ồn (dB)', 'dB', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 62;
      s += rect(16, y0, 368, 56, '#ffffff', '#94a3b8', 1.4, 8, ' class="trow" data-unit="' + r[0] + '" data-flow="' + r[2] + '" data-db="' + r[3] + '"') +
        same(56, y0 + 36, r[0], INK, 22) +
        lab(178, y0 + 24, r[1], r[2], INK, 22) +
        same(318, y0 + 36, r[3] + ' dB', INK, 22);
    });
    return card(s + lab(200, 326, '≥ 1,8 & ≤ 70 dB: ?', '≥ 1.8 & ≤ 70 dB: ?', RED, 22), 366);
  })();

  var figA1 = card(
    lab(101, 28, 'trái: yếu', 'left: weak', INK, 22) +
    lab(299, 28, 'phải: khoẻ', 'right: strong', INK, 22) +
    vacBox(14, 60, 174, 120, { flow: false, empty: true }) +
    vacBox(212, 60, 174, 120, { flow: true, empty: true }) +
    lab(200, 212, 'tháo ống lại mạnh: nghi?', 'hose off strong: check?', RED, 22),
    252
  );

  var figA2 = card(
    rect(26, 20, 152, 102, '#ffffff', LINE, 1.8, 10) +
    rect(222, 20, 152, 102, '#ffffff', LINE, 1.8, 10) +
    rect(82, 34, 40, 74, '#ffffff', INK, 1.6, 4) +
    rect(278, 34, 40, 74, '#94a3b8', INK, 1.6, 4) +
    lab(102, 154, 'lọc sạch', 'clean', INK, 22) +
    lab(298, 154, 'lọc bẩn', 'dusty', INK, 22) +
    lab(200, 214, 'thử công bằng sao?', 'fair test how?', RED, 22),
    254
  );

  var figA3 = card(
    rect(20, 18, 360, 134, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 56, 'Đem máy hút bụi lên', 'Take a vacuum cleaner', INK, 22) +
    lab(200, 104, 'Mặt Trăng có hút được?', 'to the Moon: works?', INK, 22) +
    lab(200, 186, 'Con trả lời em sao?', 'How do you reply?', '#334155', 22),
    224
  );

  var altParts = q('Sơ đồ cắt ngang máy hút bụi từ trái sang phải: đầu hút, ống mềm, thùng bụi, tấm lọc gạch chéo, quạt động cơ và cửa xả.', 'Cross-section of a vacuum cleaner from left to right: nozzle, hose, dust bin, hatched filter, fan and motor, exhaust.');
  var altPush = q('Không khí ngoài phòng dày đặc hơn bên trong thùng bụi, mũi tên xanh đi từ trái sang phải đẩy bụi vào ống.', 'Outside room air is denser than inside the bin; blue arrows move left to right pushing air and dust into the hose.');
  var altGap = q('Trái: đầu hút sát sàn tạo luồng gió nhanh cuốn vụn bánh. Phải: nhấc đầu hút cao làm gió sát sàn yếu, vụn bánh nằm yên.', 'Left: nozzle close to floor makes fast airflow lifting crumbs. Right: raised nozzle leaves weak floor airflow and still crumbs.');
  var altFilter = q('Bụi chấm nâu dừng lại trước tấm lọc gạch chéo, còn luồng khí xanh đi tiếp qua quạt động cơ ra cửa xả.', 'Brown dust stops ahead of the hatched filter while blue air flows past the fan and motor to the exhaust.');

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
    id: 'p8-vacuum-cleaner',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng áp suất chất khí: chiếc quạt nằm tận sau máy, ai đẩy vụn bánh chui vào ống hút?',
      'Extension on gas pressure: with the fan at the back, what pushes crumbs into the vacuum hose?'
    ),
    terms: [
      q('áp suất', 'pressure'),
      q('áp suất khí quyển', 'atmospheric pressure'),
      q('áp lực', 'normal force'),
      q('diện tích bị ép', 'pressed area'),
      q('chênh lệch áp suất', 'pressure difference'),
      q('luồng khí', 'airflow')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'How It Works', verified: '2026-12-31', title: q('Bên trong máy hút bụi: không khí đẩy bụi vào thế nào?', 'Inside a vacuum cleaner: how air pushes the dust in (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=ckMM7vPCboc' },
      { kind: 'video', lang: 'en', source: 'eSpares', verified: '2026-12-31', title: q('Máy hút bụi thật ra hoạt động thế nào? (tiếng Anh)', 'How a vacuum really works'), url: 'https://www.youtube.com/watch?v=UxLn2PW7iEg' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Chiều cuối năm dọn nhà, đầu hút lướt qua là vụn bánh nhảy tót vào ống. Lỡ chạm rèm cửa, máy ngoạm chặt tấm rèm và rú cao. Nửa tiếng sau, máy vẫn kêu to mà vụn bánh nằm trơ.',
          'Cleaning house on New Year’s Eve, crumbs hop into the nozzle as it glides past. Touch a curtain and it grabs tight with a high whine. Half an hour later it still roars, yet crumbs sit still.'
        ),
        prompt: q(
          'Cánh quạt nằm tận phía sau thân máy. Điều gì thật sự đẩy vụn bánh chui vào đầu ống?',
          'The fan sits far back inside the body. What actually pushes the crumbs into the nozzle?'
        ),
        figure: {
          svg: figHook,
          alt: q('Trái: lúc đầu vụn bánh bay vào ống hút. Phải: nửa tiếng sau máy vẫn chạy nhưng vụn bánh nằm yên, kèm dấu hỏi.', 'Left: crumbs lifted at first. Right: half an hour later crumbs sit still while running, with a question mark.')
        },
        options: [
          { text: q('Cánh quạt tạo sức kéo riêng hút từng hạt bụi từ xa vào thẳng đầu ống', 'The fan creates a special pulling force that yanks dust straight into the hose') },
          { text: q('Quạt hạ áp suất trong máy nên không khí ngoài phòng đẩy luồng khí và bụi vào', 'The fan lowers inner pressure so room air pushes airflow and dust in') },
          { text: q('Ống nhựa cọ xát với sàn sinh ra điện tích mạnh kéo mọi vụn bánh bay vào thùng', 'Friction along the plastic hose builds static charge that pulls crumbs inside') }
        ],
        answer: 1,
        reveal: q(
          'Máy không kéo bụi. Quạt đẩy bớt không khí ra cửa xả làm áp suất trong máy thấp hơn ngoài phòng. Không khí ngoài phòng có áp suất lớn hơn liền đẩy ùa vào đầu hút, cuốn bụi theo luồng khí chạy nhanh.',
          'The machine does not pull dust. The fan pushes air out the exhaust, lowering inner pressure below room air. Higher-pressure room air rushes into the nozzle, sweeping dust along in the fast airflow.'
        )
      },

      explore: {
        intro: q(
          'Máy mẫu giả sử có quạt mức vừa, thùng đầy nửa, lọc hơi bám bụi và ống lành; các ca ở trò 1 đều là giả sử. Con đoán trước rồi mới xem kết quả.',
          'The supposed baseline vacuum has a medium fan, half-full bin, slightly dusty filter and intact hose; game 1 cases are supposed. Guess first, then see the result.'
        ),
        widget: 'p8-vacuum-cleaner/lab',
        tasks: [
          { id: 'p8hb-t1', auto: true, text: q('Mở Gió ở đầu hút mạnh hơn hay yếu hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Is the airflow at the nozzle stronger or weaker? Get 4 cases right on the first guess.') },
          { id: 'p8hb-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'p8hb-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao dán ngôi sao hay đổi ổ cắm không đổi luồng gió, còn hở nắp thùng lại đổi?', 'Answer for yourself, then tick: why do a sticker or same-voltage socket change nothing while an ajar lid does?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Bên trong máy hút bụi có gì và ai đẩy bụi?', 'Inside a vacuum cleaner and what pushes the dust'),
            items: [
              { svg: figParts, alt: altParts,
                text: q('Đường đi từ trái sang phải: đầu hút, ống mềm, thùng bụi, tấm lọc, quạt gắn động cơ, rồi cửa xả.', 'Path from left to right: nozzle, hose, dust bin, filter, motor-driven fan, then exhaust.') },
              { svg: figPush, alt: altPush,
                text: q('Quạt đẩy khí ra cửa xả làm **áp suất** trong máy thấp hơn **áp suất khí quyển**, tạo **chênh lệch áp suất**.', 'The fan pushes air out so inner **pressure** drops below **atmospheric pressure**, creating a **pressure difference**.') },
              { svg: figGap, alt: altGap,
                text: q('Không khí ngoài đẩy vào đầu hút; khe hẹp sát sàn cho **luồng khí** chạy nhanh cuốn bụi, nhấc cao thì yếu.', 'Outside air pushes in; a narrow gap near the floor makes fast **airflow** lifting dust, weak when raised.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Bụi có bay qua cánh quạt rồi ra ngoài không? Không: quạt nằm sau tấm lọc, bụi mắc lại trước đó.', 'Does dust fly through the fan and out? No: the fan sits behind the filter, so dust is caught before it.') },
          {
            type: 'check',
            question: mc('p8hb-c1', 'explain',
              q('Giả sử áp đầu ống tròn khít lên mặt kính bàn. Trong ống áp suất thấp hơn mọi lúc, mà vụn bánh nằm ngay cạnh miệng ống vẫn yên. Vì sao?',
                'Suppose a round nozzle seals flat on a glass table. Inner pressure drops lower than ever, yet crumbs beside the mouth sit still. Why?'),
              [
                [q('Mặt kính trơn làm hạt bụi dính chặt xuống bàn mạnh hơn lực của không khí', 'The smooth glass sticks crumbs down harder than air can push them'),
                  q('Nếu nhấc hé miệng ống một chút trên chính mặt kính đó thì vụn bánh có bay vào không?', 'If you tilt the nozzle slightly open on that same glass, do the crumbs get swept in?')],
                [q('Khi bịt kín đầu ống thì cánh quạt trong máy lập tức ngừng quay để bảo vệ động cơ', 'Sealing the nozzle immediately switches off the fan blades to protect the motor'),
                  q('Đề nói áp suất trong ống đang thấp hơn mọi lúc — quạt có đang quay không?', 'The prompt says inner pressure is lower than ever — is the fan still running?')],
                [q('Miệng ống bịt kín không còn lối vào nên không có luồng khí để cuốn vụn bánh', 'With the mouth sealed shut, no air can enter to form a moving airflow that sweeps crumbs'),
                  q('Có chênh lệch áp suất nhưng không có lối hở thì không khí không chảy qua cạnh miệng ống được.', 'Even with a large pressure difference, sealing the mouth stops airflow from moving past the crumbs.'), true],
                [q('Áp suất trong ống hạ thấp quá mức khiến mọi vụn bánh xung quanh bị đẩy ra xa hơn', 'Such low pressure inside the hose pushes nearby crumbs away from the mouth'),
                  q('Không khí di chuyển từ nơi áp suất cao tới nơi áp suất thấp hay ngược lại?', 'Does air move from higher pressure toward lower pressure, or the other way around?')]
              ],
              q('Chênh lệch áp suất chỉ cuốn được bụi khi có lối cho không khí chạy thành luồng. Bịt kín miệng ống làm không khí không vào được nên vụn bánh nằm cạnh vẫn yên.',
                'A pressure difference sweeps dust only when air has a gap to flow through. Sealing the mouth stops air from entering, so nearby crumbs stay put.'),
              { svg: figC1, alt: q('Đầu ống tròn áp kín xuống mặt kính bàn, bên cạnh có hai vụn bánh nằm yên kèm dấu hỏi vì sao không nhúc nhích.', 'Round nozzle sealed flat on glass with two crumbs sitting beside it and a question mark.') })
          },
          {
            type: 'chain',
            title: q('Tấm lọc, hơi ấm động cơ và những số đo thật', 'The filter, motor cooling, and real measurements'),
            items: [
              { svg: figFilter, alt: altFilter,
                text: q('Tấm lọc giữ bụi ở phía trước và cho không khí đi qua; luồng khí qua động cơ còn giúp làm mát.', 'The filter traps dust ahead of it while letting air pass; airflow past the motor also cools it.') },
              { svg: figRealNum, alt: q('Hai khung số đo thật: ngoài khoảng 100 000 Pa, máy gia đình chênh chừng 20 000 Pa; máy thợ xây đầy bụi vữa gió tụt từ 2,3 xuống 0,85 m3 mỗi phút.', 'Two real-data boxes: outside ~100 000 Pa, home drop ~20 000 Pa; mortar dust cut a work vacuum from 2.3 to 0.85 m3/min.'),
                text: q('Số thật: khí quyển ~100 000 Pa, máy nhà chênh ~20 000 Pa; máy thợ xây hút bụi vữa giảm 2,3→0,85 m³/phút.', 'Real data: air ~100 000 Pa, home drop ~20 000 Pa; mortar dust cut a work vacuum from 2.3 to 0.85 m³/min.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Tiếng máy càng to thì hút càng khoẻ? Không hẳn: khi đầu ống bị bịt kín, máy rú cao hơn mà chẳng có luồng gió nào.', 'Does louder mean stronger? Not always: with the hose end sealed, the machine whines higher with no airflow at all.') },
          {
            type: 'check',
            question: mc('p8hb-c2', 'real-world',
              q('Giả sử máy đầu buổi hút tốt, cuối buổi vẫn kêu to mà vụn bánh nằm trơ; ống mềm không kẹt gì. Việc nào nên làm trước?',
                'Suppose a vacuum works well at first, then roars loudly yet leaves crumbs still; the hose is clear. What should be done first?'),
              [
                [q('Tắt máy, rút điện rồi đổ thùng bụi và làm sạch tấm lọc', 'Switch off, unplug, empty the dust bin, and clean the filter'),
                  q('Đổ thùng và làm sạch tấm lọc giúp đường gió thông thoáng lại an toàn khi đã rút điện.', 'Emptying the bin and cleaning the filter safely restores airflow once unplugged.'), true],
                [q('Đổi sang đầu hút thật rộng hơn để không khí vào miệng ống nhiều hơn', 'Swap to a much wider nozzle so more air enters the mouth'),
                  q('Đầu hút rộng làm gió sát sàn nhanh hơn hay chậm hơn, và có giải quyết chỗ tắc trong máy không?', 'Does a wider mouth speed up floor air, and does it clear a blockage inside the machine?')],
                [q('Nhấc đầu hút lên cao khỏi mặt sàn để máy dễ thở và hút mạnh hơn', 'Lift the nozzle high off the floor so the machine breathes better'),
                  q('Nhấc đầu hút cao khỏi mặt sàn làm luồng gió ngay chỗ vụn bánh mạnh lên hay yếu đi?', 'Does lifting the nozzle above the floor make floor-level airflow stronger or weaker?')],
                [q('Cứ để máy chạy thêm một lúc cho động cơ nóng đều rồi lực hút sẽ tăng', 'Keep running the vacuum longer so the motor warms up and lifts better'),
                  q('Gió không chạy qua làm mát mà cứ để máy chạy tiếp thì có hại cho động cơ không?', 'With weak airflow unable to cool the motor, could running it longer harm it?')]
              ],
              q('Ống không kẹt mà máy yếu đi sau buổi dọn dài thì thùng bụi và tấm lọc đã cản gió. Cần tắt máy, rút điện rồi đổ thùng và làm sạch tấm lọc trước.',
                'With a clear hose after long use, a full bin and clogged filter restrict airflow. Switch off, unplug, empty the bin, and clean the filter first.'),
              { svg: figC2, alt: q('Máy hút bụi đầy bụi trong thùng và tấm lọc tối màu, vụn bánh nằm yên trước đầu hút kèm dấu hỏi.', 'Vacuum with full bin and dark filter, crumbs sitting still at nozzle, with a question mark.') })
          },
          { type: 'callout', kind: 'warning', text: q('Tắt máy, rút điện trước khi tháo; không đưa miệng ống vào mắt, tai, tóc, miệng; không hút nước, tro nóng, mảnh thuỷ tinh.', 'Switch off and unplug before opening; keep nozzle away from eyes, ears, hair, mouth; never vacuum water, hot ash, or glass.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: quạt hạ áp suất, không khí ngoài đẩy vào, khe hẹp gió nhanh, tấm lọc giữ bụi.', 'Summary of four ideas: fan lowers pressure, outside air pushes in, narrow gap speeds air, filter traps dust.') },
        keyPoints: [
          { svg: figParts, alt: altParts, text: q('Khí đi một chiều: đầu hút, ống, thùng, tấm lọc, quạt rồi cửa xả.', 'Air moves one way: nozzle, hose, bin, filter, fan, exhaust.') },
          { svg: figPush, alt: altPush, text: q('Quạt hạ áp suất trong máy; không khí ngoài đẩy bụi vào ống.', 'The fan lowers inner pressure; room air pushes dust into the hose.') },
          { svg: figGap, alt: altGap, text: q('Khe hẹp sát sàn tạo luồng khí nhanh cuốn bụi; nhấc cao thì yếu.', 'A narrow gap near the floor speeds air; lifting it weakens airflow.') },
          { svg: figFilter, alt: altFilter, text: q('Tấm lọc giữ bụi lại; không khí sạch qua động cơ giúp làm mát.', 'The filter traps dust; clean air cools the motor on its way out.') }
        ],
        links: [
          { lesson: 'p8-pressure', note: q('Nối bài Áp suất: áp lực ép lên tấm chắn bằng chênh lệch áp suất nhân diện tích bị ép.', 'Links to Pressure: pressing force equals pressure difference times pressed area.') },
          { lesson: 'p8-fluid-pressure', note: q('Nối bài Áp suất chất lỏng và chất khí: không khí chảy từ nơi áp suất cao sang nơi áp suất thấp.', 'Links to Fluid pressure: air flows from higher pressure toward lower pressure.') }
        ]
      },

      practice: {
        questions: [
          mc('p8hb-p1', 'connect',
            q('Nối bài Áp suất: cùng một máy và cùng chênh lệch áp suất, bịt kín miệng ống bằng tấm ván nhẹ. Giữa miệng tròn nhỏ và miệng tròn rộng gấp ba, miệng nào giữ được tấm ván nặng hơn?',
              'Link to Pressure: using the same vacuum and same pressure difference, a light board seals the mouth. Between a small round mouth and one three times its area, which holds a heavier board?'),
            [
              [q('Miệng nhỏ giữ nặng hơn vì cùng áp suất dồn vào chỗ hẹp tạo lực lớn hơn', 'The small mouth holds more because crowding pressure into a small spot gives more force'),
                q('Nhớ lại công thức F = p · S: khi p giữ nguyên, diện tích S nhỏ hơn làm F lớn hơn hay nhỏ hơn?', 'Recall F = p · S: at fixed pressure difference p, does smaller area S make force F larger or smaller?')],
              [q('Miệng rộng gấp ba giữ được nặng hơn vì lực bằng chênh áp nhân diện tích bị ép', 'The triple-area mouth holds more because force equals pressure difference times area'),
                q('Cùng chênh lệch áp suất, diện tích bị ép gấp ba lần nên áp lực không khí ép tấm ván cũng gấp ba.', 'At the same pressure difference, triple the pressed area gives triple the pushing force from room air.'), true],
              [q('Hai miệng giữ được tấm ván nặng hệt nhau vì chênh lệch áp suất của máy không đổi', 'Both mouths hold the exact same weight because the pressure difference stays fixed'),
                q('Áp suất là lực trên mỗi mét vuông; vậy diện tích bị ép gấp ba thì tổng áp lực có đổi không?', 'Pressure is force per square metre; if pressed area triples, does total force stay the same?')],
              [q('Không miệng nào giữ được tấm ván vì tấm ván bịt kín sẽ tắt ngay chênh lệch áp suất', 'Neither mouth can hold the board because sealing it erases the pressure difference'),
                q('Khi bịt kín mà máy vẫn chạy, áp suất trong ống vẫn thấp hơn ngoài phòng nên không khí vẫn ép vào.', 'While running, inner pressure stays lower than room air even when sealed, so outside air presses in.')]
            ],
            q('Áp lực không khí ép tấm ván bằng chênh lệch áp suất nhân diện tích bị ép (F = Δp · S). Cùng chênh lệch áp suất, miệng rộng gấp ba có áp lực gấp ba nên giữ được tấm ván nặng hơn.',
              'Air pushing force equals pressure difference times pressed area (F = Δp · S). At equal pressure difference, triple the area gives triple the force, holding a heavier board.'),
            { svg: figP1, alt: q('Hai hình tròn trung tính biểu diễn miệng ống diện tích S và miệng ống diện tích 3S kèm dấu hỏi.', 'Two neutral circles showing nozzle area S and area 3S with a question mark.') }),
          mc('p8hb-p2', 'find-error',
            q('Bạn Tú nói: "Trong máy hút bụi là chân không, không còn chút không khí nào, nên bụi bị kéo vào." Tú nhầm ở đâu?',
              'Tu says: "Inside a vacuum cleaner is a total vacuum with zero air left, so dust gets pulled in." Where is Tu wrong?'),
            [
              [q('Trong máy không hề hạ áp suất mà áp suất còn cao hơn ngoài phòng để đẩy bụi', 'Pressure inside does not drop at all; it is higher than room air to push dust'),
                q('Nếu trong máy có áp suất cao hơn ngoài phòng thì không khí sẽ chạy vào ống hay thổi ngược ra?', 'If inside pressure were higher than the room, would air rush in or blow out?')],
              [q('Trong máy thật ra là chân không hoàn toàn, chỉ sai ở chỗ chân không đẩy chứ không kéo', 'Inside really is a total vacuum; the only mistake is that a vacuum pushes, not pulls'),
                q('Máy gia đình chỉ giảm áp suất khoảng một phần năm, vậy trong máy có hết sạch không khí không?', 'A home vacuum lowers pressure by only about one-fifth, so is all the air gone?')],
              [q('Bụi thật ra chỉ rơi vào ống nhờ trọng lực chứ áp suất không khí không có vai trò gì', 'Dust merely falls into the hose by gravity while air pressure plays no role'),
                q('Trọng lực kéo xuống dưới, sao vụn bánh lại bay ngược từ mặt sàn lên vào trong ống?', 'Gravity pulls downward — how could crumbs fly upward from the floor into the hose?')],
              [q('Trong máy vẫn còn không khí ở áp thấp hơn; chính khí ngoài phòng đẩy bụi vào', 'Most air stays inside at slightly lower pressure; higher-pressure room air pushes dust in'),
                q('Máy gia đình chỉ hạ áp chừng một phần năm; không có lực kéo, mà là không khí ngoài đẩy vào.', 'Home vacuums drop pressure by about one-fifth; nothing pulls dust, outside air pushes it in.'), true]
            ],
            q('Trong máy hút bụi không phải chân không; áp suất chỉ thấp hơn ngoài phòng chừng một phần năm. Không khí ngoài phòng áp suất cao hơn mới đẩy luồng khí và bụi vào ống.',
              'Inside a vacuum cleaner is not a true vacuum; pressure is only about one-fifth lower than room air. Higher-pressure outside air pushes airflow and dust into the hose.'),
            { svg: figP2, alt: q('Khung ghi câu nói của bạn Tú trong máy là chân không nên bụi bị kéo vào kèm dấu hỏi.', 'Frame quoting Tu that inside is a full vacuum pulling dust in, with a question mark.') }),
          mc('p8hb-p3', 'what-if',
            q('Giả sử ống mềm bị rách một lỗ to ở giữa thân ống, còn quạt vẫn quay như cũ. Gió và bụi ở đầu hút sẽ thế nào?',
              'Suppose the flexible hose tears open with a large hole halfway along while the fan spins as before. What happens to airflow and dust at the nozzle?'),
            [
              [q('Gió ở đầu hút yếu rõ, bụi khó bay lên vì không khí ngoài tràn qua chỗ rách', 'Nozzle airflow weakens sharply and dust barely lifts as room air floods in the hole'),
                q('Không khí ngoài đi lối gần qua lỗ rách vào thùng, nên chênh lệch áp suất ở đầu hút giảm mạnh.', 'Room air takes the short path through the tear, dropping the pressure difference at the nozzle.'), true],
              [q('Gió ở đầu hút mạnh gấp đôi vì không khí được nạp thêm từ cả đầu hút lẫn chỗ rách', 'Nozzle airflow doubles because air enters from both the mouth and the tear'),
                q('Lỗ rách cho không khí vào thùng dễ hơn thì áp suất trong ống ở phía đầu hút thấp hơn hay cao hơn?', 'When air leaks into the tear, does pressure near the nozzle stay lower or rise closer to room air?')],
              [q('Gió ở đầu hút vẫn mạnh như cũ vì tốc độ cánh quạt không hề thay đổi', 'Nozzle airflow stays just as strong because the fan speed did not change'),
                q('Không khí vào máy qua lỗ rách gần thùng trước hay vẫn ưu tiên đi vòng từ tận đầu hút xa?', 'Does outside air enter more easily through the closer tear or all the way from the nozzle?')],
              [q('Không khí sẽ thổi ngược từ đầu hút ra ngoài sàn nhà làm vụn bánh bắn tung toé', 'Air blows backward out of the nozzle onto the floor, scattering crumbs everywhere'),
                q('Áp suất trong thùng vẫn thấp hơn ngoài phòng, vậy không khí có thể thổi ngược ra đầu hút không?', 'Inner pressure is still below room pressure, so could air blow outward from the nozzle?')]
            ],
            q('Không khí ngoài phòng tràn vào ngay qua lỗ rách ở giữa ống vì đường ngắn hơn. Chênh lệch áp suất ở đầu hút giảm mạnh nên luồng khí ở đầu hút yếu hẳn và khó cuốn bụi.',
              'Room air floods straight into the mid-hose tear along the shorter path. That reduces the pressure difference at the nozzle, leaving floor airflow too weak to lift dust.'),
            { svg: figP3, alt: q('Máy hút bụi có lỗ rách đỏ ở giữa ống mềm, vụn bánh nằm dưới đầu hút kèm dấu hỏi.', 'Vacuum cleaner with a red tear halfway along the hose and crumbs below the nozzle, with a question mark.') }),
          {
            id: 'p8hb-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử ngoài phòng là 100 000 Pa, trong ống là 80 000 Pa. Tấm nhựa diện tích 0,0008 m² bịt kín miệng ống. Tấm nhựa bị ép với lực phần hơn bao nhiêu N?',
              'Suppose room pressure is 100 000 Pa and inside the hose is 80 000 Pa. A plastic plate sealing the mouth has area 0.0008 m². What net force in N presses it onto the mouth?'
            ),
            figure: { svg: figP4, alt: q('Miệng ống có áp suất trong 80 000 Pa, ngoài 100 000 Pa, tấm nhựa diện tích 0,0008 m2 bịt kín, hỏi lực ép bao nhiêu N.', 'Hose mouth with 80 000 Pa inside, 100 000 Pa outside, sealed by a 0.0008 m2 plate, asking net force in N.') },
            answer: 16, tolerance: 0, unit: q('N', 'N'),
            commonErrors: [
              { value: 80, feedback: q('Con mới lấy áp suất ngoài phòng nhân diện tích mà quên trừ áp suất vẫn đang đẩy từ trong ống?', 'Did you multiply room pressure alone by area and forget to subtract the inside pressure?') },
              { value: 64, feedback: q('Con mới lấy áp suất trong ống nhân diện tích; lực phần hơn phải tính theo hiệu hai bên nhé?', 'You multiplied inside pressure by area; should net force use the difference between both sides?') },
              { value: 144, feedback: q('Hai phía đẩy ngược chiều nhau thì phải trừ hay cộng hai áp suất trước khi nhân diện tích?', 'Since the two sides push opposite ways, should you subtract or add the two pressures?') }
            ],
            wrongFeedback: q('Kiểm lại hai bước: trước hết tìm hiệu áp suất giữa ngoài phòng và trong ống, rồi nhân với diện tích tấm nhựa?', 'Recheck two steps: first find the pressure difference between room and hose, then multiply by plate area?'),
            hint: q('Lấy áp suất ngoài phòng trừ áp suất trong ống, rồi nhân kết quả với diện tích bị ép nhé?', 'Subtract inside pressure from room pressure, then multiply that difference by the pressed area?'),
            explain: q('Chênh lệch áp suất là 100 000 − 80 000 = 20 000 Pa. Lực phần hơn ép tấm nhựa vào miệng ống là 20 000 · 0,0008 = 16 N.',
              'The pressure difference is 100 000 − 80 000 = 20 000 Pa. The net force pressing the plate is 20 000 · 0.0008 = 16 N.')
          },
          {
            id: 'p8hb-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng kể từ lúc bật công tắc máy hút bụi tới khi vụn bánh nằm lại trong thùng.',
              'Put the 5 stages in order from switching on the vacuum until the crumbs are trapped inside.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 linked by arrows for ordering five stages.') },
            items: [
              { text: q('Cánh quạt quay đẩy bớt không khí ra cửa xả', 'Fan blades spin and push air out the exhaust') },
              { text: q('Áp suất không khí trong thùng máy hạ xuống', 'Air pressure inside the dust bin drops lower') },
              { text: q('Không khí ngoài phòng ùa vào qua miệng ống', 'Room air rushes inward through the nozzle mouth') },
              { text: q('Vụn bánh bị luồng khí cuốn chạy dọc trong ống', 'Crumbs are swept by airflow along the hose') },
              { text: q('Vụn bánh mắc lại ở phía trước tấm lọc', 'Crumbs are trapped ahead of the filter') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Cánh quạt đẩy khí ra cửa xả làm áp suất trong thùng hạ xuống; không khí ngoài ùa vào miệng ống, cuốn vụn bánh chạy dọc ống rồi mắc lại trước tấm lọc.',
              'The fan pushes air out so bin pressure drops; room air rushes into the nozzle, sweeping crumbs along the hose until they stop ahead of the filter.')
          },
          mc('p8hb-p6', 'real-world',
            q('Bảng bốn máy giả sử: nhà có em bé ngủ nên cần lượng gió ít nhất 1,8 m³/phút và độ ồn không quá 70 dB. Chọn máy nào?',
              'Table of four supposed vacuums: a baby is sleeping, so you need at least 1.8 m³/min airflow and at most 70 dB noise. Which fits?'),
            [
              [q('Máy A, vì lượng gió 2,5 m³/phút là mạnh nhất trong bốn máy', 'Unit A, giving 2.5 m³/min, the strongest airflow of all four'),
                q('Máy A gió mạnh nhất thật, nhưng độ ồn 85 dB có vượt mốc 70 dB không?', 'Unit A has the strongest flow, yet does 85 dB exceed the 70 dB limit?')],
              [q('Máy B, vì độ ồn 60 dB là êm nhất cho em bé ngủ ngon giấc', 'Unit B, running at 60 dB, the quietest choice for a sleeping baby'),
                q('Máy B êm nhất thật, nhưng lượng gió 0,8 m³/phút có đạt mốc 1,8 m³/phút không?', 'Unit B is quietest, yet does 0.8 m³/min meet the 1.8 m³/min requirement?')],
              [q('Máy C, vì lượng gió 2,0 m³/phút và độ ồn 68 dB, đạt cả hai mốc', 'Unit C, giving 2.0 m³/min at 68 dB, meeting both requirements'),
                q('Máy C đạt cả hai điều kiện: 2,0 m³/phút (≥ 1,8) và 68 dB (≤ 70 dB).', 'Unit C passes both limits: 2.0 m³/min (≥ 1.8) and 68 dB (≤ 70 dB).'), true],
              [q('Máy D, vì lượng gió 1,2 m³/phút và độ ồn 78 dB ở mức vừa phải', 'Unit D, giving 1.2 m³/min and 78 dB as a balanced middle option'),
                q('So 1,2 với mốc 1,8 và 78 dB với mốc 70 dB xem máy D có đạt điều kiện nào không?', 'Compare 1.2 with 1.8 and 78 dB with 70 dB — does Unit D pass either?')]
            ],
            q('Chỉ máy C đạt cả hai điều kiện: gió 2,0 m³/phút (≥ 1,8) và ồn 68 dB (≤ 70 dB). A quá ồn (85 dB), B quá yếu (0,8), D trượt cả hai.',
              'Only Unit C meets both limits: 2.0 m³/min (≥ 1.8) and 68 dB (≤ 70 dB). A is too loud (85 dB), B too weak (0.8), and D misses both.'),
            { svg: figP6, alt: q('Bảng bốn máy giả sử A, B, C, D: A 2,5 và 85 dB; B 0,8 và 60 dB; C 2,0 và 68 dB; D 1,2 và 78 dB.', 'Table of four supposed units: A 2.5, 85 dB; B 0.8, 60 dB; C 2.0, 68 dB; D 1.2, 78 dB.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử về máy yếu gió dù thùng trống, phép thử tấm lọc và câu hỏi trên Mặt Trăng.',
          'Three supposed cases about a weak vacuum with an empty bin, a filter fair test, and a Moon question.'
        ),
        questions: [
          mc('p8hb-a1', 'real-world',
            q('Giả sử hai máy hệt nhau, thùng trống, lọc sạch khô. Máy trái gió ở đầu hút rất yếu và kêu cao; tháo ống mềm thì gió ở miệng thùng lại mạnh như máy phải. Nghi gì và kiểm sao?',
              'Suppose two identical vacuums have empty bins and clean filters. The left nozzle is weak and whines high; removing the hose restores full flow at the bin mouth. What to suspect and check?'),
            [
              [q('Nghi động cơ máy trái đã hỏng nặng; bật số lớn nhất chạy liền nửa giờ cho thông', 'Suspect the left motor failed; run it on high speed for half an hour to clear it'),
                q('Khi tháo ống mềm ra gió ở miệng thùng mạnh như máy phải thì động cơ có bị yếu không?', 'If airflow at the bin mouth is normal once the hose is off, is the motor weak?')],
              [q('Nghi tấm lọc bị thủng; tháo bỏ tấm lọc rồi bật máy hút thử ngay', 'Suspect a torn filter; remove the filter completely and test the machine right away'),
                q('Tháo bỏ tấm lọc sẽ làm bụi bay thẳng vào quạt và động cơ, mà lọc mới lại đang sạch.', 'Removing the filter sends dust into the fan, and the filter was already clean and dry.')],
              [q('Nghi ổ cắm điện máy trái bị yếu; cắm thêm dây nối dài rồi để máy chạy không tải', 'Suspect a weak wall socket; add an extension cord and run the vacuum unloaded'),
                q('Cùng ổ cắm mà tháo ống mềm ra gió lại mạnh ngay — vậy chỗ nghẽn nằm ở bộ phận nào?', 'On the same socket, removing the hose restored full flow — which part is blocked?')],
              [q('Nghi có vật kẹt trong ống mềm; tắt máy, rút điện rồi soi đèn kiểm tra ống', 'Suspect an object stuck in the hose; unplug, shine a light or roll a marble through'),
                q('Gió mạnh trở lại ngay khi tháo ống chỉ rõ chỗ nghẽn ở ống mềm; rút điện rồi kiểm tra an toàn.', 'Full flow without the hose points to a hose clog; unplugging first lets you check safely.'), true]
            ],
            q('Thùng trống, lọc sạch và tháo ống mềm ra gió lại mạnh chứng tỏ chỗ nghẽn nằm ngay trong ống mềm. Cần tắt máy, rút điện rồi soi đèn qua ống hoặc thả một viên bi lăn thử.',
              'Empty bin, clean filter, and normal flow with the hose off prove the blockage sits inside the hose. Switch off and unplug, then shine a light or roll a marble through it.'),
            { svg: figA1, alt: q('Trái: máy có gió ở đầu hút yếu; phải: máy giống hệt có gió mạnh, kèm dấu hỏi nghi điều gì và kiểm thế nào.', 'Left: a machine with weak airflow at the nozzle; right: an identical one with strong airflow, asking what to suspect and check.') }),
          mc('p8hb-a2', 'real-world',
            q('Giả sử con muốn biết tấm lọc bám bụi có làm máy hút yếu đi không. Bày phép thử thế nào cho công bằng?',
              'Suppose you want to test whether a dusty filter weakens a vacuum cleaner. How should you set up a fair test?'),
            [
              [q('Dùng máy nhỏ lắp lọc bẩn và máy to lắp lọc sạch rồi xem máy nào dọn nhanh hơn', 'Put the dusty filter in a small vacuum and the clean one in a big vacuum to compare'),
                q('Đổi cả loại máy lẫn tấm lọc thì sao biết hút yếu hơn là do máy nhỏ hay do lọc bẩn?', 'If both vacuum model and filter change, which one caused the weaker pickup?')],
              [q('Giữ cùng máy, đầu hút, sàn, 100 hạt gạo và số giây; chỉ đổi lọc sạch/bẩn', 'Use same vacuum, nozzle, floor, 100 rice grains, time; vary only clean/dusty filter, repeat'),
                q('Giữ nguyên mọi điều kiện khác và chỉ đổi tấm lọc, lặp lại nhiều lần giúp kết quả tin cậy.', 'Keeping every other factor fixed while varying only the filter across trials makes a fair test.'), true],
              [q('Rải 100 hạt gạo trên thảm dày cho lọc bẩn và trên sàn gạch trơn cho lọc sạch', 'Spread 100 rice grains on thick rug for the dusty filter and smooth tile for the clean one'),
                q('Hút gạo trên thảm dày khó hơn trên gạch trơn; đổi mặt sàn thì phép thử còn công bằng không?', 'Rug traps grains more than smooth tile; changing the floor ruins a fair comparison.')],
              [q('Chạy lọc sạch trong 10 giây rồi chạy lọc bẩn trong 30 giây xem bên nào hút hết trước', 'Run the clean filter for 10 seconds and the dusty filter for 30 seconds to see which clears first'),
                q('Cho hai lần thời gian chạy khác nhau thì có so được tốc độ hút của hai tấm lọc không?', 'With different running times, can you fairly compare how well the two filters pick up grains?')]
            ],
            q('Phép thử công bằng phải giữ cùng máy, cùng đầu hút, cùng mặt sàn, cùng 100 hạt gạo rải như nhau và cùng số giây; chỉ đổi lọc sạch với lọc bẩn, làm nhiều lần rồi đếm hạt còn lại.',
              'A fair test keeps the same vacuum, nozzle, floor, 100 rice grains and time; change only clean versus dusty filter, repeat several times, and count remaining grains.'),
            { svg: figA2, alt: q('Trái: tấm lọc sạch trắng; phải: tấm lọc bẩn xám, kèm dấu hỏi cách thử công bằng.', 'Left: clean white filter; right: dusty grey filter, with a question mark on fair testing.') }),
          {
            id: 'p8hb-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Em nhỏ hỏi con: "Đem máy hút bụi lên Mặt Trăng thì có hút được bụi không?" Con giải thích cho em thế nào?',
              'A younger child asks: "If we took a vacuum cleaner to the Moon, could it vacuum up dust?" How do you explain?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi câu hỏi Đem máy hút bụi lên Mặt Trăng có hút được không kèm dấu hỏi.', 'Neutral frame quoting Take a vacuum cleaner to the Moon: does it work, with a question mark.') },
            points: [
              q('Không hút được dù quạt vẫn quay bình thường.', 'It will not vacuum dust even if the fan still spins.'),
              q('Máy cần không khí ngoài có áp suất lớn hơn để đẩy bụi vào ống.', 'A vacuum needs outside air at higher pressure to push dust inside.'),
              q('Mặt Trăng hầu như không có không khí nên không tạo được luồng khí cuốn bụi.', 'The Moon has almost no air, so no airflow can form to sweep dust.')
            ],
            model: q(
              'Không hút được em ạ. Dưới Trái Đất, quạt hạ áp suất trong máy để không khí ngoài phòng đẩy luồng khí cuốn bụi vào ống. Trên Mặt Trăng hầu như không có không khí, nên dù quạt quay tít cũng không có luồng gió nào đẩy bụi vào.',
              'No, it would not work. On Earth, the fan lowers inner pressure so outside room air pushes airflow and dust into the hose. The Moon has almost no air, so even a spinning fan cannot create any airflow to push dust in.'
            ),
            explain: q('Câu trả lời cần khẳng định không hút được trên Mặt Trăng, nhắc đúng cơ chế không khí bên ngoài đẩy bụi vào và nêu rõ Mặt Trăng hầu như không có không khí nên không có luồng khí cuốn bụi.',
              'A complete reply says it cannot work on the Moon, explains that outside air pushes dust into the hose, and notes the Moon has almost no air to form airflow.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà (không cần máy): lấy một ống hút và ba mảnh giấy to hơn miệng ống nhiều lần (mảnh nhỏ nhất bằng bàn tay em bé). Hít nhẹ để giữ từng mảnh ở đầu ống, xem mảnh nào giữ được; nhờ người lớn cắt một lỗ ở giữa thân ống rồi thử lại; vẽ mũi tên chỉ không khí đẩy từ đâu và viết 2 câu. Không dùng ống hút với hạt nhỏ hay vụn giấy.',
          'At-home task (no vacuum needed): take a drinking straw and three paper sheets much wider than the straw mouth (smallest at least hand-sized). Inhale gently to hold each sheet at the tip; ask an adult to cut a hole halfway along the straw and retry; draw arrows showing where air pushes from and write 2 sentences. Never use straws with crumbs or powder.'
        )
      },

      review: {
        cards: [
          { id: 'p8hb-r1', front: q('Bộ phận nào tạo ra chênh lệch áp suất trong máy hút bụi và không khí đi theo chiều nào?', 'Which part creates the pressure difference in a vacuum, and which way does air flow?'),
            back: q('Quạt do động cơ quay đẩy không khí ra cửa xả làm áp suất trong máy hạ xuống. Không khí đi một chiều: đầu hút → ống mềm → thùng bụi → tấm lọc → quạt → cửa xả.', 'The motor-driven fan pushes air out the exhaust, lowering inner pressure. Air flows one way: nozzle → hose → bin → filter → fan → exhaust.') },
          { id: 'p8hb-r2', front: q('Vì sao nói máy hút bụi không kéo bụi mà là không khí bên ngoài đẩy bụi vào?', 'Why do we say a vacuum does not pull dust, rather outside air pushes it in?'),
            back: q('Áp suất trong máy thấp hơn áp suất khí quyển ngoài phòng nên không khí ngoài phòng ùa vào miệng ống, tạo luồng khí chạy nhanh cuốn bụi đi theo.', 'Inner pressure is below room atmospheric pressure, so room air rushes into the nozzle, creating fast airflow that sweeps dust along.') },
          { id: 'p8hb-r3', front: q('Vì sao đầu hút sát sàn cuốn bụi mạnh hơn hẳn khi nhấc cao khỏi sàn?', 'Why does a nozzle close to the floor lift dust far better than when lifted high?'),
            back: q('Khe hẹp sát sàn buộc luồng khí chui qua rất nhanh để cuốn bụi; nhấc cao thì không khí tới từ mọi phía nên gió sát sàn yếu hẳn.', 'A narrow gap near the floor forces air to move fast enough to sweep dust; lifting it lets air arrive from all sides, slowing floor air.') },
          { id: 'p8hb-r4', front: q('Tấm lọc có vai trò gì và luồng khí sau khi qua tấm lọc còn giúp ích gì cho máy?', 'What does the filter do, and how does the air past the filter help the machine?'),
            back: q('Tấm lọc giữ hạt bụi ở phía trước và cho không khí sạch đi qua; luồng khí ấy đi qua động cơ còn giúp làm mát động cơ.', 'The filter traps dust on its front side while letting clean air pass; that airflow also cools the motor on its way out.') },
          { id: 'p8hb-r5', front: q('Khi dùng hoặc tháo kiểm tra máy hút bụi, cần nhớ những quy tắc an toàn nào?', 'What safety rules matter when using or inspecting a vacuum cleaner?'),
            back: q('Tắt máy và rút điện trước khi tháo; không đưa miệng ống vào mắt, tai, tóc, miệng; không hút nước, tro nóng hay mảnh thuỷ tinh.', 'Switch off and unplug before opening; keep the nozzle away from eyes, ears, hair and mouth; never vacuum water, hot ash or glass.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
