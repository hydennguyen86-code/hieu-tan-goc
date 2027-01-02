/* Lesson p8-cabin-window v1 — Grade 8 extension: aeroplane cabin window bleed hole and pressure difference.
 * Sources consulted (read 2026-12-31, [trích]):
 * - Smithsonian National Air and Space Museum, howthingsfly.si.edu/ask-an-explainer/why-dont-windows-planes-shatter-due-pressure-difference-inside-and-outside-cabin
 * - FAA Advisory Circular AC 25.775-1, faa.gov/documentLibrary/media/Advisory_Circular/AC_25_775-1.pdf
 * - Slate Explainer (2015), slate.com/human-interest/2015/05/whats-that-thing-why-are-there-holes-in-airplane-windows.html
 * - US Patent US5988566A, patents.google.com/patent/US5988566A/en
 * - National Academies Press, ncbi.nlm.nih.gov/books/NBK207472/
 * Real numbers: ~11 000 m outside pressure ~1/5 of sea level; normal cabin pressure >= 75 kPa (sea level ~101 kPa).
 * All other numbers in games and questions are giả sử (assumed) for grade 8 reasoning.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerLesson) return;
  var S = KL.svg;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (kPa|Pa|m|cm|mm|phút|giờ|lần|chuyến)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (kPa|Pa|m|cm|mm|min|h)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function opt(vi, en, correct, fvi, fen) { return { text: q(vi, en), correct: !!correct, feedback: q(fvi, fen) }; }
  function wrap(w, h, body) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" class="kl-svg">' + body + '</svg>';
  }
  function fig(svg, altVi, altEn, capVi, capEn) {
    var o = { svg: svg, alt: q(altVi, altEn) };
    if (capVi) o.caption = q(capVi, capEn);
    return o;
  }

  var INK = '#0f172a', LINE = '#334155', CABIN = '#fef9c3', GAP = '#e0f2fe', SKY = '#bae6fd',
    INNER = '#cbd5e1', MID = '#3b82f6', OUTER = '#1e3a8a', DOT = '#f97316', PUSH = '#dc2626', OK = '#15803d';

  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.5) + '"' : '') + (extra || '') + '/>';
  }
  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }
  function dots(x0, y0, w, h, count) {
    var s = '', cols = Math.max(1, Math.round(Math.sqrt(count * (w / h)))), rows = Math.max(1, Math.ceil(count / cols));
    for (var i = 0; i < count; i++) {
      var c = i % cols, r = Math.floor(i / cols);
      var cx = Math.round(x0 + ((c + 0.5) / cols) * w), cy = Math.round(y0 + ((r + 0.5) / rows) * h);
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="3.5" fill="' + DOT + '"/>';
    }
    return s;
  }
  function panes3(x, y, w, h, o) {
    o = o || {};
    var cabW = Math.round(w * 0.36), gapW = Math.round(w * 0.25), skyW = w - cabW - gapW;
    var xIn = x + cabW - 8, xMid = x + cabW + 8, xOut = x + cabW + gapW;
    var holeY = y + h - 26;
    var s = rect(x, y, cabW + 8, h, CABIN, null, 0, 8) +
      rect(x + cabW + 8, y, gapW - 8, h, GAP, null, 0, 0) +
      rect(xOut, y, skyW, h, SKY, null, 0, 8) +
      rect(x, y, w, h, 'none', LINE, 2, 8) +
      rect(xIn, y + 6, 5, h - 12, INNER, LINE, 1, 1);
    if (o.sealed) {
      s += rect(xMid, y + 6, 7, h - 12, MID, LINE, 1, 1);
    } else {
      s += rect(xMid, y + 6, 7, holeY - y - 6, MID, LINE, 1, 1) +
        rect(xMid, holeY + 8, 7, y + h - 6 - (holeY + 8), MID, LINE, 1, 1);
    }
    s += rect(xOut, y + 6, 12, h - 12, OUTER, LINE, 1.5, 1);
    if (o.cabDots) s += dots(x + 8, y + 12, cabW - 22, h - 24, o.cabDots);
    if (o.gapDots) s += dots(xMid + 10, y + 12, gapW - 24, h - 24, o.gapDots);
    if (o.skyDots) s += dots(xOut + 16, y + 12, skyW - 24, h - 24, o.skyDots);
    return s;
  }

  /* ---------- lesson figures ---------- */
  var figHook = fig(wrap(400, 260,
    rect(0, 0, 400, 260, '#f8fafc', null, 0, 14) +
    rect(96, 26, 152, 204, '#e2e8f0', LINE, 3, 48) +
    rect(112, 42, 120, 172, SKY, '#1e3a8a', 3, 38) +
    '<circle cx="150" cy="100" r="16" fill="#ffffff"/>' +
    '<circle cx="174" cy="104" r="20" fill="#ffffff"/>' +
    '<circle cx="198" cy="108" r="13" fill="#ffffff"/>' +
    '<circle cx="172" cy="184" r="4.5" fill="#0f172a"/>' +
    '<circle cx="172" cy="184" r="13" fill="none" stroke="' + PUSH + '" stroke-width="2.5"/>' +
    S.arrow(280, 184, 192, 184, PUSH, 3) +
    S.t(336, 184, 'Lỗ nhỏ?', 'Hole?', { size: 22, weight: 800, fill: PUSH }) +
    S.t(44, 128, '10 km', '10 km', { size: 22, weight: 700, fill: INK })
  ), 'Cửa sổ máy bay nhìn từ trong khoang, phía dưới kính có một lỗ nhỏ xíu được khoanh đỏ kèm dấu hỏi.',
    'An aeroplane window seen from inside the cabin, with a tiny hole near the bottom circled in red and a question mark.');

  var figThreePanes = fig(wrap(400, 270,
    rect(0, 0, 400, 270, '#f8fafc', null, 0, 14) +
    panes3(26, 62, 348, 134, { cabDots: 0, gapDots: 0, skyDots: 0 }) +
    S.t(82, 24, 'Khoang', 'Cabin', { size: 22, weight: 700, fill: INK }) +
    S.t(196, 24, 'Khe', 'Gap', { size: 22, weight: 700, fill: INK }) +
    S.t(316, 24, 'Ngoài', 'Sky', { size: 22, weight: 700, fill: INK }) +
    S.t(82, 224, 'Trong', 'Inner', { size: 22, weight: 700, fill: LINE }) +
    S.t(200, 224, 'Giữa', 'Mid', { size: 22, weight: 700, fill: MID }) +
    S.t(316, 224, 'Ngoài', 'Outer', { size: 22, weight: 700, fill: OUTER })
  ), 'Mặt cắt ngang cửa sổ máy bay gồm ba tấm kính song song: tấm trong mỏng, tấm giữa có lỗ nhỏ phía dưới và tấm ngoài dày kín.',
    'Cross-section of an aeroplane window with three parallel panes: thin inner pane, middle pane with a tiny lower hole, and thick sealed outer pane.');

  var figThinAir = fig(wrap(400, 270,
    rect(0, 0, 400, 270, '#f8fafc', null, 0, 14) +
    panes3(26, 62, 348, 134, { cabDots: 12, gapDots: 8, skyDots: 2 }) +
    S.t(96, 24, 'Khí dày', 'Dense', { size: 22, weight: 700, fill: INK }) +
    S.t(304, 24, 'Khí thưa', 'Thin', { size: 22, weight: 700, fill: INK }) +
    S.t(200, 224, 'Ngoài ép yếu hơn', 'Sky pushes less', { size: 22, weight: 700, fill: LINE })
  ), 'Bên trong khoang có nhiều hạt khí màu cam dày đặc, còn ngoài trời trên cao chỉ có rất ít hạt khí thưa thớt.',
    'Inside the cabin, orange air particles are dense, while high outside air has very few sparse particles.');

  var figRealNum = fig(wrap(400, 260,
    rect(0, 0, 400, 260, '#f8fafc', null, 0, 14) +
    rect(16, 24, 178, 212, CABIN, LINE, 2, 12) +
    rect(206, 24, 178, 212, SKY, LINE, 2, 12) +
    S.t(105, 58, 'Khoang', 'Cabin', { size: 22, weight: 800, fill: INK }) +
    S.t(105, 130, 'từ 75 kPa', '75 kPa up', { size: 28, weight: 800, fill: OK }) +
    S.t(105, 186, 'Biển: 101', 'Sea: 101', { size: 22, weight: 700, fill: LINE }) +
    S.t(295, 58, 'cao 11 000 m', '11,000 m up', { size: 22, weight: 800, fill: INK }) +
    S.t(295, 130, 'chừng 1/5', 'about 1/5', { size: 28, weight: 800, fill: OUTER }) +
    S.t(295, 186, 'mặt biển', 'sea level', { size: 22, weight: 700, fill: LINE })
  ), 'So sánh số thực tế: trong khoang giữ tối thiểu 75 kPa (mặt biển khoảng 101 kPa), còn ngoài trời ở độ cao 11 000 m chỉ còn khoảng 1/5 mặt biển.',
    'Real figures: cabin pressure stays at least 75 kPa (sea level about 101 kPa), while at 11,000 m outside air is about 1/5 of sea level.');

  var figBleed = fig(wrap(400, 270,
    rect(0, 0, 400, 270, '#f8fafc', null, 0, 14) +
    panes3(26, 62, 348, 134, { cabDots: 10, gapDots: 9, skyDots: 2 }) +
    S.arrow(130, 173, 180, 173, PUSH, 4) +
    S.arrow(212, 128, 266, 128, PUSH, 5) +
    S.t(106, 24, 'Khoang ≈ Khe', 'Cabin ≈ Gap', { size: 22, weight: 800, fill: OK }) +
    S.t(300, 24, 'Tấm ngoài', 'Outer pane', { size: 22, weight: 800, fill: PUSH }) +
    S.t(200, 224, 'Khí cân bằng qua lỗ', 'Air balances via hole', { size: 22, weight: 700, fill: LINE })
  ), 'Không khí đi qua lỗ nhỏ ở tấm giữa làm áp suất trong khe gần bằng khoang; mũi tên đỏ lớn đẩy ra ngoài tập trung ở tấm kính ngoài.',
    'Air passes through the hole in the middle pane so gap pressure nearly equals cabin pressure; the large red push acts on the outer pane.');

  var figBothFaces = fig(wrap(400, 270,
    rect(0, 0, 400, 270, '#f8fafc', null, 0, 14) +
    panes3(26, 62, 348, 134, { cabDots: 10, gapDots: 9, skyDots: 2 }) +
    S.arrow(212, 110, 276, 110, PUSH, 5) + S.arrow(212, 148, 276, 148, PUSH, 5) +
    S.t(106, 24, 'Giữa: nhẹ', 'Mid: light', { size: 22, weight: 800, fill: OK }) +
    S.t(300, 24, 'Ngoài: nặng', 'Outer: heavy', { size: 22, weight: 800, fill: PUSH }) +
    S.t(200, 224, 'Tấm ngoài chịu gần hết', 'Outer pane takes most', { size: 22, weight: 700, fill: LINE })
  ), 'Hai mặt tấm giữa có số hạt khí gần như nhau; hai mũi tên đỏ đẩy vào tấm kính ngoài.',
    'Both sides of the middle pane have nearly the same number of air dots; two red arrows push on the outer pane.');

  var figPushNotSuck = fig(wrap(400, 270,
    rect(0, 0, 400, 270, '#f8fafc', null, 0, 14) +
    rect(26, 62, 160, 134, CABIN, LINE, 2, 10) +
    rect(214, 62, 160, 134, GAP, LINE, 2, 10) +
    dots(36, 72, 140, 114, 14) + dots(224, 72, 140, 114, 4) +
    S.arrow(172, 129, 228, 129, PUSH, 5) +
    S.t(106, 24, 'Áp suất lớn', 'High p', { size: 22, weight: 700, fill: INK }) +
    S.t(294, 24, 'Áp suất nhỏ', 'Low p', { size: 22, weight: 700, fill: INK }) +
    S.t(200, 224, 'Mạnh đẩy sang yếu', 'High pushes to low', { size: 22, weight: 700, fill: PUSH })
  ), 'Bên trái nhiều hạt khí ép mạnh đẩy dòng khí qua khe sang bên phải nơi ít hạt khí hơn.',
    'Dense air on the left pushes air across the opening toward the lower-pressure side on the right.');

  var figDefog = fig(wrap(400, 270,
    rect(0, 0, 400, 270, '#f8fafc', null, 0, 14) +
    panes3(26, 62, 348, 134, { cabDots: 6, gapDots: 4, skyDots: 1 }) +
    '<circle cx="222" cy="96" r="6" fill="#38bdf8" opacity="0.7"/>' +
    '<circle cx="222" cy="122" r="5" fill="#38bdf8" opacity="0.7"/>' +
    '<circle cx="222" cy="146" r="6" fill="#38bdf8" opacity="0.7"/>' +
    S.arrow(182, 173, 134, 173, '#0284c7', 4) +
    S.t(200, 24, 'Ẩm thoát qua lỗ', 'Moisture vents', { size: 22, weight: 800, fill: '#0369a1' }) +
    S.t(200, 224, 'Giảm mờ khe kính', 'Cuts gap fogging', { size: 22, weight: 700, fill: LINE })
  ), 'Hơi ẩm trong khe giữa theo không khí thoát qua lỗ nhỏ về khoang khô hơn, giảm hơi nước ngưng tụ trên mặt kính lạnh.',
    'Moisture in the gap moves through the tiny hole into the drier cabin air, cutting fogging on the cold outer pane.');

  var figSummary = fig(wrap(400, 270,
    rect(0, 0, 400, 270, '#f8fafc', null, 0, 14) +
    rect(12, 18, 182, 234, CABIN, LINE, 2, 12) +
    rect(206, 18, 182, 234, SKY, LINE, 2, 12) +
    S.t(103, 54, 'Lỗ giữa', 'Mid hole', { size: 22, weight: 800, fill: INK }) +
    S.t(103, 126, 'Cân áp', 'Balanced', { size: 22, weight: 700, fill: OK }) +
    S.t(103, 198, 'Giảm mờ', 'Less fog', { size: 22, weight: 700, fill: '#0369a1' }) +
    S.t(297, 54, 'Ngoài kín', 'Sealed', { size: 22, weight: 800, fill: OUTER }) +
    S.t(297, 126, 'Chịu đẩy', 'Takes load', { size: 22, weight: 700, fill: PUSH }) +
    S.t(297, 198, 'Không xì', 'No leak', { size: 22, weight: 700, fill: INK })
  ), 'Tóm tắt hai cột: lỗ ở tấm giữa giúp áp suất khoang gần bằng khe và giảm mờ kính; tấm ngoài kín chịu chênh lệch áp suất nên khí không xì ra trời.',
    'Two-column summary: the middle hole equalises cabin and gap pressure and cuts fogging; the sealed outer pane bears the pressure difference so air stays in.');

  var figC1 = fig(wrap(400, 270,
    rect(0, 0, 400, 270, '#f8fafc', null, 0, 14) +
    panes3(18, 62, 170, 134, { cabDots: 7, gapDots: 7, skyDots: 2 }) +
    panes3(212, 62, 170, 134, { sealed: true, cabDots: 7, gapDots: 7, skyDots: 2 }) +
    S.t(103, 24, 'A: lỗ hở', 'A: open', { size: 22, weight: 800, fill: INK }) +
    S.t(297, 24, 'B: lỗ kín', 'B: taped', { size: 22, weight: 800, fill: PUSH }) +
    S.t(103, 224, 'Phẳng', 'Flat', { size: 22, weight: 700, fill: OK }) +
    S.t(297, 224, 'Cong đâu?', 'Bows how?', { size: 22, weight: 800, fill: PUSH })
  ), 'Hai mẫu cửa trong phòng thử: Cửa A để hở lỗ nên tấm giữa phẳng; Cửa B dán kín lỗ từ mặt đất, dấu hỏi tấm giữa cong về đâu.',
    'Two test windows: Window A has an open hole with a flat middle pane; Window B had its hole taped at sea level, with a question mark on which way it bows.');

  var figC2 = fig(wrap(400, 270,
    rect(0, 0, 400, 270, '#f8fafc', null, 0, 14) +
    rect(34, 66, 68, 124, '#e0f2fe', LINE, 2, 8) + '<circle cx="68" cy="162" r="2.5" fill="' + INK + '"/>' +
    rect(122, 66, 68, 124, '#e0f2fe', LINE, 2, 8) + '<circle cx="156" cy="162" r="4.5" fill="' + INK + '"/>' +
    rect(210, 66, 68, 124, '#e0f2fe', LINE, 2, 8) + '<circle cx="244" cy="162" r="7" fill="' + INK + '"/>' +
    rect(298, 66, 68, 124, '#e0f2fe', LINE, 2, 8) + '<circle cx="332" cy="162" r="10" fill="' + INK + '"/>' +
    S.t(200, 24, 'bốn cỡ lỗ', '4 hole sizes', { size: 22, weight: 800, fill: INK }) +
    S.t(200, 224, 'Thử công bằng?', 'Fair test?', { size: 22, weight: 800, fill: PUSH })
  ), 'Bốn khung kính giống nhau chỉ khác độ rộng lỗ nhỏ phía dưới, kèm dấu hỏi về cách thử công bằng.',
    'Four identical window frames differing only in hole width near the bottom, with a question mark about a fair test.');

  var figP1 = fig(wrap(400, 260,
    rect(0, 0, 400, 260, '#f8fafc', null, 0, 14) +
    rect(82, 108, 236, 122, '#e0f2fe', LINE, 2.5, 10) +
    rect(72, 88, 256, 22, '#93c5fd', LINE, 2.5, 6) +
    rect(182, 74, 36, 14, PUSH, LINE, 2, 4) +
    S.arrow(120, 44, 120, 82, LINE, 4) + S.arrow(280, 44, 280, 82, LINE, 4) +
    S.t(200, 24, 'Nút hơi?', 'Vent?', { size: 22, weight: 800, fill: PUSH }) +
    S.t(200, 162, 'Hộp tủ lạnh', 'Cold box', { size: 22, weight: 700, fill: INK })
  ), 'Hộp đựng thức ăn lấy từ tủ lạnh có nắp đóng chặt và một nút thông hơi nhỏ màu đỏ trên nắp kèm dấu hỏi.',
    'A chilled food container with a tight lid and a small red vent tab on top with a question mark.');

  var figP2 = fig(wrap(400, 270,
    rect(0, 0, 400, 270, '#f8fafc', null, 0, 14) +
    panes3(26, 62, 348, 134, { cabDots: 8, gapDots: 7, skyDots: 2 }) +
    path('M150,80 L176,176 M176,80 L150,176', PUSH, 4) +
    S.t(200, 24, 'Bỏ tấm giữa?', 'Drop middle?', { size: 22, weight: 800, fill: PUSH }) +
    S.t(200, 224, 'Cho nhẹ hơn?', 'Save weight?', { size: 22, weight: 700, fill: LINE })
  ), 'Mặt cắt ba lớp kính trong đó tấm giữa bị gạch chéo đỏ kèm câu hỏi liệu có nên bỏ tấm giữa không.',
    'Three-pane cross-section with a red cross over the middle pane asking whether it can be removed.');

  var figP3 = fig(wrap(400, 270,
    rect(0, 0, 400, 270, '#f8fafc', null, 0, 14) +
    path('M44,86 L310,176', '#0284c7', 4) +
    S.arrow(254, 157, 316, 178, '#0284c7', 4) +
    rect(24, 184, 352, 16, '#cbd5e1', LINE, 2, 4) +
    S.t(100, 24, 'Hạ độ cao', 'Descending', { size: 22, weight: 800, fill: INK }) +
    S.t(290, 62, 'Khoang tăng', 'Cabin rises', { size: 22, weight: 700, fill: OK }) +
    S.t(200, 226, 'Khí ở lỗ đi đâu?', 'Air flow at hole?', { size: 22, weight: 800, fill: PUSH })
  ), 'Đường bay đang hạ dần về đường băng sát biển, áp suất khoang tăng dần, kèm dấu hỏi dòng khí qua lỗ nhỏ.',
    'A flight path descending toward a runway by the sea as cabin pressure rises, with a question mark about air through the hole.');

  var figP4 = fig(wrap(400, 270,
    rect(0, 0, 400, 270, '#f8fafc', null, 0, 14) +
    rect(16, 46, 114, 144, CABIN, LINE, 2, 10) +
    rect(143, 46, 114, 144, GAP, MID, 2, 10) +
    rect(270, 46, 114, 144, SKY, OUTER, 2, 10) +
    S.t(73, 86, 'Khoang', 'Cabin', { size: 22, weight: 700, fill: INK }) +
    S.t(73, 156, '78 kPa', '78 kPa', { size: 24, weight: 800, fill: INK }) +
    S.t(200, 86, 'Khe', 'Gap', { size: 22, weight: 700, fill: INK }) +
    S.t(200, 156, '75 kPa', '75 kPa', { size: 24, weight: 800, fill: MID }) +
    S.t(327, 86, 'Ngoài', 'Sky', { size: 22, weight: 700, fill: INK }) +
    S.t(327, 156, '24 kPa', '24 kPa', { size: 24, weight: 800, fill: OUTER }) +
    S.t(200, 224, 'Ngoài − giữa = ? kPa', 'Outer − mid = ? kPa', { size: 22, weight: 800, fill: PUSH })
  ), 'Mặt cắt cửa sổ ghi ba số: trong khoang 78 kPa, trong khe 75 kPa, ngoài trời 24 kPa, kèm dấu hỏi hiệu hai chênh lệch áp suất.',
    'Window cross-section showing cabin 78 kPa, gap 75 kPa, and outside 24 kPa, asking how much larger the outer difference is than the middle one.');

  var figP5 = fig(wrap(400, 240,
    rect(0, 0, 400, 240, '#f8fafc', null, 0, 14) +
    [0, 1, 2, 3, 4].map(function (i) {
      var x = 20 + i * 74;
      return rect(x, 102, 56, 68, '#ffffff', LINE, 2, 8) +
        S.t(x + 28, 142, String(i + 1), String(i + 1), { size: 24, weight: 800, fill: INK }) +
        (i < 4 ? S.arrow(x + 58, 136, x + 72, 136, '#0284c7', 3) : '');
    }).join('') +
    S.t(200, 32, 'Xếp 5 bước lên cao', 'Order 5 climb steps', { size: 22, weight: 800, fill: INK })
  ), 'Năm ô trống đánh số từ 1 đến 5 nối nhau bằng mũi tên để xếp thứ tự năm bước khi máy bay lên cao.',
    'Five empty numbered boxes from 1 to 5 linked by arrows to order the five stages during climb.');

  var P6_ROWS = [
    ['A', 2, 45],
    ['B', 19, 9],
    ['C', 4, 16],
    ['D', 11, 32]
  ];
  var figP6 = fig(wrap(400, 300,
    rect(0, 0, 400, 300, '#f8fafc', null, 0, 14) +
    S.t(200, 22, 'Chọn kiểu hợp?', 'Which fits?', { size: 22, weight: 800, fill: INK }) +
    S.t(68, 72, 'Kiểu', 'Type', { size: 22, weight: 700, fill: LINE }) +
    S.t(196, 72, 'Giữa', 'Mid', { size: 22, weight: 700, fill: LINE }) +
    S.t(326, 72, 'Hết mờ', 'Defog', { size: 22, weight: 700, fill: LINE }) +
    P6_ROWS.map(function (r, i) {
      var y = 112 + i * 44;
      return rect(22, y, 356, 36, '#ffffff', '#94a3b8', 1.5, 6,
        ' class="trow" data-way="' + r[0] + '" data-dp="' + r[1] + '" data-min="' + r[2] + '"') +
        S.t(68, y + 25, r[0], r[0], { size: 22, weight: 800, fill: INK }) +
        S.t(196, y + 25, String(r[1]), String(r[1]), { size: 22, weight: 700, fill: INK }) +
        S.t(326, y + 25, String(r[2]), String(r[2]), { size: 22, weight: 700, fill: INK });
    }).join('')
  ), 'Bảng bốn kiểu cửa sổ thử nghiệm A, B, C, D với chênh lệch trên tấm giữa (2, 19, 4, 11 kPa) và thời gian hết mờ (45, 9, 16, 32 phút).',
    'Table of four test window designs A, B, C, D showing middle-pane difference (2, 19, 4, 11 kPa) and defog time (45, 9, 16, 32 min).');

  var figA1 = fig(wrap(400, 270,
    rect(0, 0, 400, 270, '#f8fafc', null, 0, 14) +
    rect(46, 66, 118, 126, SKY, LINE, 2.5, 28) +
    rect(236, 66, 118, 126, '#cbd5e1', LINE, 2.5, 28) +
    '<circle cx="105" cy="172" r="4" fill="' + INK + '"/>' +
    '<circle cx="295" cy="172" r="5" fill="#64748b"/>' +
    S.t(105, 24, 'H11: trong', 'R11: clear', { size: 22, weight: 700, fill: OK }) +
    S.t(295, 24, 'H12: mờ?', 'R12: fog?', { size: 22, weight: 800, fill: PUSH }) +
    S.t(200, 224, 'Mới thay kính H12', 'Replaced R12 pane', { size: 22, weight: 700, fill: LINE })
  ), 'So sánh cửa sổ hàng 11 trong suốt với cửa sổ hàng 12 bị mờ hơi nước sau khi thợ thay tấm kính giữa tuần trước.',
    'Comparison of clear row 11 window and fogged row 12 window after a mechanic replaced row 12 middle pane last week.');

  var figA2 = fig(wrap(400, 270,
    rect(0, 0, 400, 270, '#f8fafc', null, 0, 14) +
    [0, 1, 2].map(function (i) {
      var x = 28 + i * 54;
      return rect(x, 70, 42, 116, '#e0f2fe', LINE, 2, 6) + '<circle cx="' + (x + 21) + '" cy="166" r="3.5" fill="' + INK + '"/>';
    }).join('') +
    [0, 1, 2].map(function (i) {
      var x = 220 + i * 54;
      return rect(x, 70, 42, 116, '#e0f2fe', LINE, 2, 6);
    }).join('') +
    S.t(103, 24, '3 có lỗ', '3 holed', { size: 22, weight: 700, fill: INK }) +
    S.t(295, 24, '3 không lỗ', '3 unholed', { size: 22, weight: 700, fill: INK }) +
    S.t(200, 224, 'Thử công bằng?', 'Fair test?', { size: 22, weight: 800, fill: PUSH })
  ), 'Sáu khung kính thử nghiệm giống nhau: ba khung có lỗ nhỏ và ba khung không có lỗ, kèm dấu hỏi cách thử công bằng.',
    'Six identical test frames: three with a tiny hole and three without, asking how to test fogging fairly.');

  var figA3 = fig(wrap(400, 270,
    rect(0, 0, 400, 270, '#f8fafc', null, 0, 14) +
    rect(136, 26, 128, 152, '#e2e8f0', '#334155', 2.5, 36) +
    rect(152, 40, 96, 124, '#ffffff', '#64748b', 2, 26) +
    '<circle cx="200" cy="146" r="4" fill="#0f172a"/>' +
    rect(34, 86, 62, 28, '#cbd5e1', '#334155', 2, 4) +
    path('M298,118 L352,82', '#334155', 4) +
    S.t(65, 142, 'Keo', 'Tape', { size: 22, weight: 700, fill: '#334155' }) +
    S.t(326, 142, 'Bút', 'Pen', { size: 22, weight: 700, fill: '#334155' }) +
    S.t(200, 224, 'Nói và làm gì?', 'Say and do?', { size: 22, weight: 800, fill: '#0f172a' })
  ), 'Hình trung tính gồm cửa sổ máy bay có lỗ nhỏ ở giữa, cuộn băng keo bên trái và cây bút bên phải kèm dấu hỏi.',
    'Neutral sketch showing an aeroplane window with its tiny hole in the centre, tape on the left, and a pen on the right with a question mark.');

  /* ---------- questions (11: p8cs-c1..a3, PLACES = [1,0,2,3,1,2,0,3]) ---------- */
  var Q_C1 = {
    id: 'p8cs-c1', type: 'mcq', kind: 'explain',
    prompt: q('Giả sử trong phòng thử: khoang 78 kPa, ngoài 24 kPa. Cửa A hở lỗ, tấm giữa phẳng. Cửa B dán kín lỗ từ mặt đất (101 kPa). Tấm giữa cửa B cong về đâu?', 'Suppose a test has cabin 78 kPa, sky 24 kPa. Window A’s hole is open: flat middle pane. Window B was taped at sea level (101 kPa). Which way does B’s middle pane bow?'),
    figure: figC1,
    options: [
      opt('Cong ra phía ngoài trời vì ngoài trời có áp suất nhỏ nhất',
        'Outward toward the sky because sky pressure is smallest', false,
        'Hai mặt của tấm giữa chạm vào chỗ nào? Có mặt nào chạm ngoài trời không?', 'What do the two faces of the middle pane touch? Does either touch the sky?'),
      opt('Cong về phía ghế ngồi vì khí 101 kPa trong khe ép mạnh hơn khoang',
        'Inward toward the seat because 101 kPa gap air pushes harder', true,
        'Khe cửa B giữ mức 101 kPa lớn hơn khoang 78 kPa nên đẩy tấm giữa phồng về phía ghế ngồi.',
        'The sealed gap stays at 101 kPa, higher than the 78 kPa cabin, pushing the middle pane toward the seat.'),
      opt('Vẫn đứng phẳng hệt cửa A vì tấm ngoài đã chặn hết không khí',
        'Stays flat like Window A because the outer pane blocks all air', false,
        'Lỗ bị dán kín rồi thì không khí trong khe còn qua lại với khoang được không?', 'With the hole taped, can gap air still pass to and from the cabin?'),
      opt('Không cong mà chỉ mờ hơi nước vì chênh lệch áp suất hai bên quá nhỏ', 'Does not bow and only fogs because the pressure difference is tiny', false,
        'Trong khe và trong khoang, hai con số áp suất có gần nhau không?', 'Are the two pressure values, gap and cabin, close to each other?')
    ],
    explain: q('Lỗ ở cửa B bị dán kín từ mặt đất nên khí 101 kPa kẹt lại trong khe. Khi khoang hạ xuống 78 kPa, khí trong khe ép mạnh hơn nên đẩy tấm giữa cong về phía ghế ngồi.',
      'Taping Window B at sea level traps 101 kPa air in the gap. When cabin pressure drops to 78 kPa, the gap pushes harder and bows the middle pane toward the seat.')
  };

  var Q_C2 = {
    id: 'p8cs-c2', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử kĩ sư muốn biết riêng ĐỘ RỘNG LỖ có làm áp suất trong khe cân bằng mau hơn không. Cách thử nào chắc nhất?', 'Suppose engineers want to know if HOLE WIDTH alone makes gap pressure balance faster. Which test is surest?'),
    figure: figC2,
    options: [
      opt('Thử bốn độ rộng lỗ trên cùng khung kính, cùng mức giảm áp suất, đo ba lần mỗi cỡ',
        'Test four hole widths on the same frame with the same pressure drop, three trials each', true,
        'Chỉ thay đổi đúng độ rộng lỗ và giữ nguyên khung kính, mức giảm áp suất rồi lặp lại ba lần.',
        'Only hole width changes while frame and pressure drop stay fixed, with three repeated trials each.'),
      opt('Thử bốn độ rộng lỗ nhưng lỗ càng to thì đặt trên khung kính càng dày và càng rộng hơn', 'Test four hole widths, but use thicker and wider frames for the larger holes each time', false,
        'Khung cũng khác nhau thì mau hơn là do lỗ hay do khung?', 'If the frames differ too, is it the hole or the frame?'),
      opt('Thử bốn độ rộng lỗ với bốn mức giảm áp suất khác nhau rồi đo một lần duy nhất',
        'Test four hole widths with four different pressure drops, measuring once each', false,
        'Mức giảm áp suất cũng đổi thì con biết nhờ đâu mà mau?', 'If the pressure drop changes too, how would you know the cause?'),
      opt('Chỉ đo một cỡ lỗ duy nhất trên máy bay đang bay rồi tự đoán cho ba cỡ lỗ còn lại',
        'Measure just one hole size on a flight and guess the times for the other three', false,
        'Ba cỡ lỗ kia có số đo thật nào chưa?', 'Are there any real measurements for the other three sizes?')
    ],
    explain: q('Muốn biết tác động của riêng độ rộng lỗ, cần giữ nguyên khung kính và mức giảm áp suất, chỉ đổi độ rộng lỗ và đo lặp vài lần mỗi cỡ.',
      'To isolate hole width, keep the frame and pressure drop identical, vary only hole width, and repeat trials for each size.')
  };

  var Q_P1 = {
    id: 'p8cs-p1', type: 'mcq', kind: 'connect',
    prompt: q('Nhớ lại bài áp suất: hộp thức ăn kín lấy từ tủ lạnh rất khó mở nắp, nhưng bật nút thông hơi nhỏ trên nắp thì mở dễ ngay. Điều này giống lỗ kính máy bay ở điểm nào?',
      'From the pressure lesson: a sealed fridge container is hard to open until you pop the tiny lid vent. How is this like the aeroplane window hole?'),
    figure: figP1,
    options: [
      opt('Nút nhỏ làm diện tích nắp nhỏ lại nên áp lực của bàn tay lên nắp tăng mạnh', 'The tiny vent shrinks lid area so your hand force becomes much larger', false,
        'Bật nút thì cái nắp có nhỏ đi không?', 'Does the lid get smaller when the vent opens?'),
      opt('Nút nhỏ hút hết hơi lạnh ra ngoài nên nắp tự bật lên không cần kéo',
        'The tiny vent sucks all cold air out so the lid pops off by itself', false,
        'Không khí tự chạy từ chỗ ép yếu qua chỗ ép mạnh được không?', 'Can air move by itself from lower to higher pressure?'),
      opt('Nút mở cho khí vào cân bằng áp suất hai mặt nắp nên hết bị ép chặt',
        'Opening the vent lets air equalise lid pressure so it stops clamping', true,
        'Khi áp suất trong hộp bằng khí quyển bên ngoài, không còn chênh lệch ép nắp xuống nữa.',
        'Once inside pressure matches the room air outside, no pressure difference clamps the lid down.'),
      opt('Nút nhỏ làm nhựa nắp mềm ra tức thì nên tay nhấc nắp lên nhẹ hơn',
        'The tiny vent softens the plastic lid at once so it lifts more easily', false,
        'Nhựa vừa lấy ra khỏi tủ lạnh có mềm ra trong một giây không?', 'Can plastic fresh from the fridge soften in one second?')
    ],
    explain: q('Trong tủ lạnh khí trong hộp nguội nên ép yếu hơn khí quyển, khiến nắp bị ép chặt. Bật nút nhỏ cho khí ngoài đi vào cân bằng hai bên, giống lỗ ở tấm kính giữa cân bằng khe với khoang.',
      'Cold air inside the box presses less than room air, clamping the lid. Opening the vent lets air equalise both sides, just like the middle pane hole.')
  };

  var Q_P2 = {
    id: 'p8cs-p2', type: 'mcq', kind: 'find-error',
    prompt: q('Giả sử Khoa nói: “Bay bình thường thì tấm ngoài chịu gần hết chênh lệch áp suất, vậy bỏ luôn tấm giữa cho máy bay nhẹ hơn.” Khoa sai ở đâu?', 'Suppose Khoa says, “In normal flight the outer pane takes nearly all the pressure difference, so remove the middle pane to save weight.” Where is Khoa wrong?'),
    figure: figP2,
    options: [
      opt('Tấm giữa mới là tấm chắn bụi và vết trầy do hành khách chạm vào',
        'The middle pane is the one that stops passenger scratches and smudges', false,
        'Tấm nào nằm sát ghế, nơi tay khách chạm tới?', 'Which pane sits by the seat, where hands can touch?'),
      opt('Bỏ tấm giữa thì không khí trong khoang sẽ lập tức xì hết ra ngoài trời',
        'Removing the middle pane would immediately leak all cabin air to the sky', false,
        'Lúc bay bình thường, tấm ngoài có còn kín không?', 'In normal flight, is the outer pane still sealed?'),
      opt('Bỏ tấm giữa thì tấm nhựa mỏng sát ghế phải gánh hết áp suất khoang mỗi lần máy bay lên cao', 'Without the middle pane, the thin plastic by the seat must take all the cabin pressure on every climb', false,
        'Tấm nhựa sát ghế có phải là lớp giữ áp suất không?', 'Is the plastic panel by the seat a layer that holds pressure?'),
      opt('Tấm giữa là lớp dự phòng, sẵn sàng chịu chênh lệch áp suất nếu tấm ngoài gặp sự cố',
        'The middle pane is a backup ready to bear the pressure difference if the outer pane fails', true,
        'Bình thường tấm giữa được giữ nhẹ tải để khi cần vẫn đủ bền làm lớp chắn dự phòng.',
        'Keeping the middle pane lightly loaded normally preserves it as a strong backup if needed.')
    ],
    explain: q('Tấm giữa là lớp dự phòng an toàn. Nhờ có lỗ nhỏ, lúc bay bình thường tấm ngoài gánh tải chính, còn tấm giữa sẵn sàng thay thế nếu tấm ngoài gặp sự cố.',
      'The middle pane is a safety backup. The tiny hole keeps normal load on the outer pane so the middle pane stays ready if the outer pane ever fails.')
  };

  var Q_P3 = {
    id: 'p8cs-p3', type: 'mcq', kind: 'what-if',
    prompt: q('Giả sử máy bay đang hạ độ cao về sân bay sát biển nên áp suất trong khoang tăng dần. Chuyện gì xảy ra ở lỗ nhỏ trên tấm giữa?',
      'Suppose the plane descends toward a sea-level airport so cabin pressure gradually rises. What happens at the tiny hole in the middle pane?'),
    figure: figP3,
    options: [
      opt('Không khí từ ngoài trời tràn thẳng qua lỗ nhỏ vào trong khoang khách',
        'Outside sky air rushes straight through the tiny hole into the cabin', false,
        'Không khí ngoài trời muốn vô khe thì phải qua tấm nào?', 'Which pane would outside air have to pass to reach the gap?'),
      opt('Không khí từ khoang đi qua lỗ vào khe, làm áp suất khe tăng theo khoang',
        'Cabin air enters through the hole, raising gap pressure with the cabin', true,
        'Khoang ép mạnh hơn khe nên đẩy khí qua lỗ vào khe, giữ hai mặt tấm giữa luôn gần bằng nhau.',
        'Higher cabin pressure pushes air into the gap, keeping both sides of the middle pane nearly equal.'),
      opt('Không khí từ khe chạy ngược vào khoang làm áp suất khe giảm sâu hơn nữa',
        'Air leaves the gap into the cabin, making gap pressure fall even lower', false,
        'Lúc này khoang hay khe đang ép mạnh hơn?', 'Right now, which pushes harder, the cabin or the gap?'),
      opt('Lỗ nhỏ tự đóng kín lại khi hạ cánh nên áp suất khe giữ nguyên mức lúc bay cao',
        'The tiny hole closes itself on descent so gap pressure stays at cruise level', false,
        'Cái lỗ này có nắp hay van gì để đóng không?', 'Does this hole have any lid or valve to close it?')
    ],
    explain: q('Khi hạ độ cao, áp suất khoang tăng lớn hơn áp suất khe. Không khí bị đẩy từ khoang qua lỗ nhỏ vào khe để hai mặt tấm giữa tiếp tục gần bằng nhau.',
      'During descent, cabin pressure rises above gap pressure. Air is pushed from the cabin through the hole into the gap so both faces of the middle pane stay nearly balanced.')
  };

  var Q_P4 = {
    id: 'p8cs-p4', type: 'numeric', kind: 'compute',
    prompt: q('Giả sử lúc bay cao, áp suất trong khoang là 78 kPa, trong khe giữa là 75 kPa, ngoài trời là 24 kPa. Chênh lệch áp suất trên tấm ngoài lớn hơn trên tấm giữa bao nhiêu kPa?',
      'Suppose in high flight cabin pressure is 78 kPa, gap pressure is 75 kPa, and outside is 24 kPa. How many kPa larger is the pressure difference on the outer pane than on the middle pane?'),
    figure: figP4,
    answer: 48, tolerance: 0, unit: q('kPa', 'kPa'),
    commonErrors: [
      { value: 51, feedback: q('Số này là của tấm nào? Đề hỏi một tấm hay so hai tấm?', 'Which pane is this for? Does the question ask about one pane or compare two?') },
      { value: 54, feedback: q('Mặt trong của tấm ngoài chạm vào khoang hay chạm vào khe?', 'Does the inner face of the outer pane touch the cabin or the gap?') },
      { value: 3, feedback: q('Số này là của tấm giữa. Tấm ngoài thì sao?', 'This is for the middle pane. What about the outer pane?') }
    ],
    hint: q('Mỗi tấm kính có hai mặt. Mặt nào chạm khoang, mặt nào chạm khe, mặt nào chạm ngoài trời?', 'Each pane has two faces. Which touch the cabin, which the gap, and which the sky?'),
    wrongFeedback: q('Con đã xem đủ hai tấm chưa, và mỗi tấm con lấy đúng áp suất ở hai mặt của nó chưa?', 'Have you checked both panes, using the pressures on the two faces of each one?'),
    explain: q('Chênh lệch trên tấm ngoài là 75 − 24 = 51 kPa. Chênh lệch trên tấm giữa là 78 − 75 = 3 kPa. Tấm ngoài chịu lớn hơn 51 − 3 = 48 kPa.',
      'Outer-pane difference is 75 − 24 = 51 kPa. Middle-pane difference is 78 − 75 = 3 kPa. The outer pane takes 51 − 3 = 48 kPa more.')
  };

  var Q_P5 = {
    id: 'p8cs-p5', type: 'order', kind: 'explain',
    prompt: q('Xếp 5 bước theo đúng thứ tự khi máy bay leo lên độ cao lớn.',
      'Put the 5 stages in order as the aeroplane climbs to high altitude.'),
    figure: figP5,
    items: [
      { id: 's1', text: q('Không khí ngoài trời loãng dần nên ép vào cửa sổ yếu hơn.', 'Outside air thins and pushes less on the window.') },
      { id: 's2', text: q('Hệ thống giữ áp suất trong khoang mạnh hơn nhiều so với ngoài trời.', 'Cabin pressure is kept much higher than outside.') },
      { id: 's3', text: q('Không khí qua lại lỗ nhỏ ở tấm giữa, nối khoang với khe.', 'Air moves through the middle-pane hole between cabin and gap.') },
      { id: 's4', text: q('Áp suất trong khe giữa dần gần bằng áp suất trong khoang.', 'Gap pressure comes to nearly match cabin pressure.') },
      { id: 's5', text: q('Gần như toàn bộ chênh lệch áp suất dồn lên tấm kính ngoài.', 'Nearly all the pressure difference lands on the outer pane.') }
    ],
    wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
    explain: q('Lên cao, ngoài trời ép yếu hơn; khoang giữ áp suất cao; khí đi qua lỗ làm khe gần bằng khoang; cuối cùng tấm ngoài chịu gần hết chênh lệch.',
      'Climbing lowers outside pressure; the cabin stays pressurised; air through the hole matches gap to cabin; the outer pane takes nearly all the difference.')
  };

  var Q_P6 = {
    id: 'p8cs-p6', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử bốn kiểu cửa thử nghiệm có tấm giữa chịu 2 tới 19 kPa và hết mờ sau 9 tới 45 phút. Cần kiểu chịu tối đa 5 kPa và hết mờ tối đa 20 phút. Chọn kiểu nào?',
      'Suppose four test designs have middle-pane differences from 2 to 19 kPa and defog times from 9 to 45 min. A design must stay at most 5 kPa and defog within 20 min. Which fits?'),
    figure: figP6,
    options: [
      opt('Kiểu A, vì tấm giữa chỉ chịu 2 kPa, nhỏ nhất trong bốn kiểu', 'Design A, because its middle pane takes just 2 kPa, the least', false,
        'Cột áp suất thì đạt, còn cột hết mờ thì sao?', 'The pressure column passes, but what about fog time?'),
      opt('Kiểu B, vì chỉ 9 phút là hết mờ, mau nhất trong bảng', 'Design B, because it clears in just 9 minutes, the fastest', false,
        'Cột hết mờ thì đạt, còn cột áp suất thì sao?', 'The fog column passes, but what about pressure?'),
      opt('Kiểu C, vì chịu 4 kPa (không quá 5) và hết mờ sau 16 phút (không quá 20)', 'Design C, because 4 kPa is within 5 and 16 minutes is within 20', true,
        'Kiểu C có 4 kPa (không quá 5 kPa) và 16 phút (không quá 20 phút), đạt cả hai điều kiện.',
        'Design C has 4 kPa (within 5 kPa) and 16 min (within 20 min), meeting both limits.'),
      opt('Kiểu D, vì 11 kPa và 32 phút đều nằm ở khoảng giữa so với các kiểu còn lại', 'Design D, because 11 kPa and 32 minutes both sit in the middle of the table', false,
        'Đặt từng số của kiểu D cạnh mức cần có, số nào đạt?', 'Put each Design D number beside its limit. Which one passes?')
    ],
    explain: q('Kiểu A hết mờ quá lâu, kiểu B để tấm giữa chịu quá nhiều, kiểu D hỏng cả hai. Chỉ kiểu C đạt: 4 kPa, dưới mức 5, và 16 phút, dưới mức 20.', 'Design A clears too slowly, B loads the middle pane too much, and D fails both. Only C passes: 4 kPa is under 5 and 16 minutes is under 20.')
  };

  var Q_A1 = {
    id: 'p8cs-a1', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử tuần trước thợ thay tấm kính giữa ở hàng ghế 12 và trét keo viền. Từ đó, lúc bay, cửa hàng 12 hay bị mờ trong khe. Nghi điều gì và kiểm thế nào?', 'Suppose a mechanic replaced row 12’s middle pane and applied edge sealant last week. Since then, row 12 fogs inside the gap in flight. What do you suspect, and how would you check?'),
    figure: figA1,
    options: [
      opt('Nghi keo bít lỗ làm kẹt ẩm; thợ so lỗ hàng 12 với hàng bên, thông sạch và theo dõi 5 chuyến',
        'Suspect sealant blocked the hole; compare row 12, clear it, and track 5 flights', true,
        'Kiểm tra thẳng nguyên nhân có thể nhất sau lần trét keo và đối chiếu lại kết quả qua nhiều chuyến bay.',
        'This checks the likeliest cause after sealing and verifies the fix across several flights.'),
      opt('Nghi tấm nhựa sát ghế bị dơ; lau khô hàng 12, để hàng bên y nguyên rồi so qua 5 chuyến', 'Suspect a dirty seat-side panel; wipe row 12, leave the next row, compare over 5 flights', false,
        'Chỗ mờ nằm trong khe hay nằm trên tấm nhựa sát ghế?', 'Is the fog inside the gap or on the seat-side panel?'),
      opt('Nghi gió điều hoà thổi lạnh hàng 12; đo nhiệt độ không khí ở hàng 12 và hàng bên qua 5 chuyến', 'Suspect cold air vents at row 12; measure air temperature there and next door for 5 flights', false,
        'Gió điều hoà có vừa đổi vào tuần trước không?', 'Did the air vents change last week?'),
      opt('Nghi khách ngồi đó thở sát kính; để trống ghế đó 5 chuyến rồi xem còn mờ không', 'Suspect breath on the glass; leave that seat empty for 5 flights and check', false,
        'Khách mỗi chuyến mỗi khác, sao chỉ hàng 12 mờ hoài từ tuần trước?', 'Passengers change every flight, so why has only row 12 fogged since last week?')
    ],
    explain: q('Sự cố xuất hiện ngay sau khi thay kính và trét keo ở hàng 12 nên thợ cần kiểm tra xem keo có làm tắc lỗ thông khí không, thông sạch dưới mặt đất rồi theo dõi qua 5 chuyến.',
      'Because fogging started right after row 12 was sealed, the mechanic should inspect and clear any blocked hole on the ground, then monitor 5 flights.')
  };

  var Q_A2 = {
    id: 'p8cs-a2', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử nhóm kĩ sư muốn biết cái lỗ nhỏ trên tấm giữa có giúp khe kính bớt mờ hơi nước không. Cách so nào công bằng nhất?', 'Suppose engineers want to know if the tiny middle-pane hole really cuts fogging in the gap. Which comparison is fairest?'),
    figure: figA2,
    options: [
      opt('Đặt 3 khung có lỗ trong phòng lạnh khô và 3 khung không lỗ trong phòng ẩm hơn rồi ước lượng bằng mắt thường',
        'Put 3 holed frames in a dry cold room and 3 unholed frames in a humid room and eyeball both groups', false,
        'Hai phòng khác nhau thì mờ nhiều hơn là do lỗ hay do phòng?', 'If the rooms differ, is more fog from the hole or the room?'),
      opt('Chỉ thử 1 khung có lỗ trong đúng 10 phút rồi suy ra luôn kết quả cho cả nhóm khung không có lỗ, khỏi thử thêm khung nào', 'Test just 1 holed frame for 10 min and assume how every unholed frame would behave without testing it', false,
        'Khung nào không có lỗ để so?', 'Which frame without a hole is there to compare?'),
      opt('Đặt 3 khung có lỗ làm bằng kính rất dày và 3 khung không lỗ làm bằng kính mỏng hơn trong cùng phòng lạnh', 'Put 3 thick holed frames and 3 thin unholed ones in the same cold room', false,
        'Ngoài cái lỗ ra, hai nhóm còn khác nhau thứ gì?', 'Besides the hole, what else differs between the groups?'),
      opt('Dùng 6 khung giống nhau (3 có lỗ, 3 không lỗ), cùng độ ẩm và lạnh ngoài, chụp mỗi 10 phút suốt 1 giờ đo vùng mờ',
        'Use 6 identical frames (3 holed, 3 unholed), same humidity and cold, photos every 10 min for 1 h', true,
        'Có nhóm đối chứng, giữ nguyên mọi điều kiện khác và đo định lượng diện tích mờ theo từng mốc thời gian.',
        'It uses a fair control group, keeps conditions identical, and measures fogged area quantitatively over time.')
    ],
    explain: q('Thí nghiệm công bằng cần hai nhóm khung giống hệt nhau (chỉ khác có lỗ hay không), cùng độ ẩm và độ lạnh ngoài trời, rồi chụp ảnh đo diện tích mờ đều đặn suốt 1 giờ.',
      'A fair test compares identical holed and unholed frames under the same humidity and outside cold, measuring fogged area from timed photos over 1 h.')
  };

  var Q_A3 = {
    id: 'p8cs-a3', type: 'open', kind: 'explain',
    prompt: q('Trên chuyến bay, em nhỏ thấy cái lỗ ở cửa sổ nên sợ không khí xì hết ra ngoài, đòi lấy băng keo bịt lại và gõ cây bút lên kính. Con nói và làm gì?',
      'On a flight, your younger sibling spots the hole, fears the air will leak out, and wants to tape it shut and tap the glass with a pen. What do you say and do?'),
    figure: figA3,
    points: [
      q('Giải thích lỗ ở tấm giữa giúp cân bằng áp suất, còn tấm ngoài vẫn kín.', 'Explain the hole is in the middle pane for pressure balance; outer pane is sealed.'),
      q('Cất băng keo và bút: không bịt, không chọc, không gõ vào cửa sổ.', 'Put away tape and pen: never block, poke, or tap the window.'),
      q('Nhắc ngồi yên, cài dây an toàn; thấy nứt hay tiếng rít báo tiếp viên ngay.', 'Stay seated with belt on; report any crack or hiss to crew at once.')
    ],
    model: q('Mình nói em yên tâm: lỗ nhỏ ở tấm giữa giúp cân bằng áp suất, tấm ngoài vẫn kín nên khí không xì ra trời. Mình cất băng keo và bút, không bịt hay gõ kính, nhắc em ngồi yên, cài dây an toàn; thấy nứt hay nghe tiếng rít thì báo tiếp viên ngay.', 'I tell my sibling not to worry: the small middle-pane hole balances pressure, and the outer pane is sealed, so air stays in. I put away the tape and pen, remind them to sit still and buckle up, and tell crew at once about a crack or hissing.'),
    explain: q('Giải thích đúng cấu tạo ba lớp kính giúp em hết lo, đồng thời giữ đúng nguyên tắc an toàn trên máy bay.',
      'Explaining the three-pane design calms the worry while keeping cabin window safety rules.')
  };

  var WARN_VI = 'Đi máy bay: ngồi yên, cài dây an toàn. Đừng bịt, đừng chọc, đừng gõ vô cửa sổ. Thấy kính nứt hay nghe tiếng rít: báo tiếp viên ngay.';
  var WARN_EN = 'On a flight: stay seated with your belt fastened. Never block, poke, or tap the window. Report any crack or hiss to crew at once.';

  KL.registerLesson({
    id: 'p8-cabin-window', version: 1, subject: 'physics', grade: 8,
    title: q('Cửa sổ máy bay có cái lỗ nhỏ xíu: sao không khí không xì ra trời?',
      'A tiny hole in an aeroplane window: why doesn’t the air leak out?'),
    summary: q('Bài mở rộng Áp suất: cửa sổ máy bay có lỗ nhỏ, sao không khí trong khoang không xì ra trời?', 'Extension of Pressure: an aeroplane window has a tiny hole, so why does cabin air stay in?'),
    terms: [
      { vi: 'áp suất', en: 'pressure' },
      { vi: 'áp suất khí quyển', en: 'atmospheric pressure' },
      { vi: 'áp lực', en: 'pressing force' },
      { vi: 'diện tích bị ép', en: 'area pressed' },
      { vi: 'kilôpascal (kPa)', en: 'kilopascal (kPa)' },
      { vi: 'chênh lệch áp suất', en: 'pressure difference' },
      { vi: 'hơi nước ngưng tụ', en: 'condensing water vapour' }
    ],
    videos: [
      {
        kind: 'video', lang: 'vi', source: 'Tách! Khoa Học',
        title: q('Vì sao cửa sổ máy bay có lỗ mà khoang vẫn kín?', 'Why a plane window can have a hole and the cabin stays sealed (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=Qb1yRaJZ3ow', verified: '2027-01-02'
      },
      {
        kind: 'video', lang: 'en', source: 'Hidden Systems',
        title: q('Vì sao cửa sổ máy bay có lỗ nhỏ? (tiếng Anh)', 'Why airplane windows have tiny holes'),
        url: 'https://www.youtube.com/watch?v=_4znouePRPw', verified: '2027-01-02'
      }
    ],
    steps: {
      hook: {
        scenario: q('Lần đầu đi máy bay, con được ngồi sát cửa sổ. Ngó xuống mép dưới ô kính, con thấy một cái lỗ tròn nhỏ xíu. Máy bay đang cao chừng 10 km, bên ngoài không khí rất loãng, mà cửa sổ lại có lỗ.', 'On your first flight you sit by the window. Near the bottom of the pane you spot a tiny round hole. You are about 10 km up, the air outside is very thin, and yet the window has a hole.'),
        figure: figHook,
        prompt: q('Vì sao không khí trong khoang không xì hết ra ngoài qua cái lỗ nhỏ ấy?',
          'Why doesn’t the cabin air leak out into the sky through that tiny hole?'),
        options: [
          { text: q('Vì lỗ quá nhỏ nên hạt khí không chui lọt qua được', 'Because the hole is too small for air particles to fit through'), correct: false },
          { text: q('Vì lỗ chỉ nằm ở tấm giữa, còn tấm kính ngoài vẫn kín hoàn toàn', 'Because the hole is only in the middle pane while the outer pane stays sealed'), correct: true },
          { text: q('Vì áp suất ngoài trời cao ngang trong khoang nên không có chênh lệch', 'Because outside pressure matches cabin pressure so there is no difference'), correct: false }
        ],
        reveal: q('Cửa sổ máy bay có ba lớp kính. Cái lỗ chỉ nằm trên tấm kính giữa, còn tấm ngoài cùng vẫn kín hoàn toàn nên không khí trong khoang không hề xì ra trời.',
          'An aeroplane window has three panes. The hole is only in the middle pane, while the outer pane is completely sealed, so cabin air never leaks into the sky.')
      },
      explore: {
        intro: q('Có hai trò chơi với số giả sử. Trò một đoán lực đẩy lên tấm ngoài đổi thế nào; trò hai đoán bên nào ép mạnh hơn. Chỉ tính lần đoán đầu tiên của mỗi câu.',
          'There are two games using assumed numbers. Game one asks how the push on the outer pane changes; game two asks which side pushes harder. Only your first guess counts.'),
        widget: 'p8-cabin-window/lab',
        tasks: [
          { id: 'p8cs-t1', auto: true, text: q('Mở Tấm ngoài bị đẩy nhẹ hơn hay mạnh hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Is the outer pane pushed less or more? Get 4 cases right on the first guess.') },
          { id: 'p8cs-t2', auto: true, text: q('Mở Bên nào ép mạnh hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which side pushes harder? Get 4 cases right on the first guess.') },
          { id: 'p8cs-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao một tấm kính có lỗ lại chịu ít chênh lệch áp suất hơn tấm kín?', 'Answer for yourself, then tick: why does a pane with a hole take less pressure difference than a sealed pane?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              { text: q('Cửa sổ máy bay gồm ba lớp: tấm trong mỏng chắn trầy, tấm giữa có lỗ nhỏ, tấm ngoài dày kín.', 'The window has three layers: thin inner guard, middle pane with a hole, thick sealed outer pane.'), svg: figThreePanes.svg, alt: figThreePanes.alt },
              { text: q('Khi bay lên cao, không khí ngoài trời loãng dần nên ép vào cửa sổ yếu hơn nhiều.', 'Higher up, outside air gets thinner and presses much less on the window.'), svg: figThinAir.svg, alt: figThinAir.alt },
              { text: q('Ở khoảng 11 000 m, áp suất ngoài trời chỉ khoảng 1/5 mặt biển; khoang giữ tối thiểu 75 kPa.', 'At about 11,000 m, outside pressure is roughly 1/5 of sea level; the cabin stays at least 75 kPa.'), svg: figRealNum.svg, alt: figRealNum.alt }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Cái lỗ thông thẳng ra trời? Không: lỗ chỉ ở tấm giữa, còn tấm kính ngoài vẫn kín hoàn toàn.',
              'Does the hole open straight to the sky? No: it is only in the middle pane; the outer pane is sealed.')
          },
          {
            type: 'chain',
            items: [
              { text: q('Nhờ lỗ nhỏ trên tấm giữa, không khí đi qua lại khiến áp suất khe gần bằng áp suất khoang.', 'Through the middle hole, air moves so gap pressure nearly matches cabin pressure.'), svg: figBleed.svg, alt: figBleed.alt },
              { text: q('Hai mặt tấm giữa bị ép gần như nhau, nên gần như toàn bộ chênh lệch dồn lên tấm ngoài.', 'Both faces of the middle pane feel nearly equal pushes, so the outer pane takes almost the whole difference.'), svg: figBothFaces.svg, alt: figBothFaces.alt },
              { text: q('Lưu ý: không khí không “bị hút” qua lỗ, mà nơi áp suất lớn hơn đẩy khí sang nơi nhỏ hơn.', 'Note: air is not “sucked” through the hole; higher pressure pushes air toward lower pressure.'), svg: figPushNotSuck.svg, alt: figPushNotSuck.alt }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Ba tấm kính chia đều sức đẩy? Không: bình thường tấm ngoài chịu gần hết, hai mặt tấm giữa ép gần bằng nhau.',
              'Do all three panes share the push equally? No: normally the outer pane takes almost all of it.')
          },
          { type: 'check', question: Q_C1 },
          {
            type: 'chain',
            items: [
              { text: q('Lỗ nhỏ còn giúp hơi ẩm trong khe thoát sang khoang khô hơn, giảm hơi nước ngưng tụ làm mờ kính.', 'The hole also lets gap moisture vent into drier cabin air, cutting water vapour fogging.'), svg: figDefog.svg, alt: figDefog.alt },
              { text: q('Tấm ngoài chạm trời lạnh nên hơi nước trong khe dễ đọng thành giọt li ti ngay trên tấm đó.', 'The outer pane touches freezing air, so vapour in the gap easily condenses into tiny drops on it.'), svg: figThreePanes.svg, alt: figThreePanes.alt }
            ]
          },
          { type: 'check', question: Q_C2 },
          { type: 'callout', kind: 'warning', text: q(WARN_VI, WARN_EN) }
        ]
      },
      summary: {
        figure: figSummary,
        keyPoints: [
          { text: q('Cửa sổ máy bay có ba lớp kính, tấm ngoài cùng kín hoàn toàn.', 'An aeroplane window has three panes; the outer one is completely sealed.'), svg: figThreePanes.svg, alt: figThreePanes.alt },
          { text: q('Lỗ chỉ nằm ở tấm giữa nên khí trong khoang không xì ra.', 'The tiny hole sits only in the middle pane, so cabin air stays in.'), svg: figBleed.svg, alt: figBleed.alt },
          { text: q('Áp suất khe gần bằng khoang nên tấm ngoài chịu gần hết chênh lệch.', 'Gap pressure nearly equals cabin pressure, so the outer pane takes the load.'), svg: figRealNum.svg, alt: figRealNum.alt },
          { text: q('Nơi áp suất lớn đẩy khí sang nơi áp suất nhỏ hơn.', 'Higher pressure pushes air toward lower pressure.'), svg: figPushNotSuck.svg, alt: figPushNotSuck.alt },
          { text: q('Lỗ nhỏ còn giúp hơi ẩm thoát ra nên kính bớt mờ.', 'The hole also lets moisture out, so the window fogs less.'), svg: figDefog.svg, alt: figDefog.alt }
        ],
        links: [
          { lesson: 'p8-pressure', note: q('Từ p = F/S, chênh lệch áp suất nhân diện tích kính cho ra áp lực đẩy lên tấm kính ngoài.', 'From p = F/S, pressure difference times glass area gives the pressing force on the outer pane.') },
          { lesson: 'p8-fluid-pressure', note: q('Càng lên cao cột không khí phía trên càng ít nên áp suất khí quyển càng giảm, giống áp suất chất lỏng đổi theo độ sâu.', 'Higher up, less air lies above so atmospheric pressure drops, just as liquid pressure changes with depth.') }
        ]
      },
      practice: {
        intro: q('Con dùng chênh lệch áp suất và cấu tạo ba lớp kính để trả lời sáu câu sau.',
          'Use pressure difference and the three-pane design to answer the next six questions.'),
        questions: [Q_P1, Q_P2, Q_P3, Q_P4, Q_P5, Q_P6]
      },
      apply: {
        intro: q('Con vận dụng vào các tình huống giả sử về sửa chữa, thí nghiệm và an toàn trên chuyến bay.',
          'Apply these ideas to assumed maintenance, experiment, and flight safety situations.'),
        questions: [Q_A1, Q_A2, Q_A3],
        mission: q('Nhiệm vụ ở nhà: lấy hai chai nhựa mỏng rỗng giống nhau, rửa sạch lau khô, mở nắp để 5 phút trong phòng. Nhờ người lớn chọc một lỗ nhỏ xíu trên nắp chai 2. Vặn chặt cả hai nắp, lấy dây đo vòng eo từng chai. Đặt cả hai vào ngăn mát tủ lạnh 1 giờ rồi đo lại ngay. Lặp 3 lần, ghi bảng và viết 2 câu: chai nào móp, và nắp có lỗ giống tấm kính nào của cửa sổ máy bay.',
          'Home mission: take two identical thin empty plastic bottles, wash and dry them, and leave caps off 5 min in the room. Ask an adult to poke a tiny hole in bottle 2’s cap. Screw both tight and measure each waist with string. Put both in the fridge for 1 h, then re-measure right away. Repeat 3 times in a table and write 2 sentences: which bottle dents, and which aeroplane window pane the holed cap matches.')
      },
      review: {
        cards: [
          {
            id: 'p8cs-r1',
            front: q('Cửa sổ máy bay có mấy lớp kính và cái lỗ nhỏ nằm ở tấm nào?', 'How many panes does an aeroplane window have, and which pane holds the tiny hole?'),
            back: q('Có ba lớp: tấm trong mỏng chắn trầy, tấm giữa có lỗ nhỏ phía dưới và tấm ngoài dày kín hoàn toàn.', 'Three panes: a thin inner scratch pane, a middle pane with the tiny hole near the bottom, and a thick sealed outer pane.')
          },
          {
            id: 'p8cs-r2',
            front: q('Vì sao khi bay cao, tấm kính ngoài chịu gần hết chênh lệch áp suất?', 'Why does the outer pane bear nearly all the pressure difference in high flight?'),
            back: q('Vì khí đi qua lỗ ở tấm giữa làm áp suất khe gần bằng khoang, nên hai mặt tấm giữa bị ép gần như nhau.', 'Air moves through the middle hole so gap pressure nearly matches the cabin, leaving both sides of the middle pane nearly balanced.')
          },
          {
            id: 'p8cs-r3',
            front: q('Ngoài cân bằng áp suất, cái lỗ nhỏ còn giúp ích gì cho khe kính?', 'Besides balancing pressure, how else does the tiny hole help the window gap?'),
            back: q('Nó cho hơi ẩm trong khe thoát sang khoang khô hơn, giảm hơi nước ngưng tụ làm mờ kính.', 'It lets moisture in the gap vent into drier cabin air, reducing water vapour fogging on the cold glass.')
          },
          {
            id: 'p8cs-r4',
            front: q('Vì sao không nên nói không khí “bị hút” qua lỗ nhỏ?', 'Why should we not say air is “sucked” through the tiny hole?'),
            back: q('Vì chỗ áp suất nhỏ không hề kéo khí; chính nơi có áp suất lớn hơn đẩy không khí sang nơi áp suất nhỏ hơn.', 'Lower pressure never pulls air; higher pressure pushes air toward the lower-pressure side.')
          },
          {
            id: 'p8cs-r5',
            front: q('Khi đi máy bay, con cần nhớ quy tắc an toàn nào với cửa sổ?', 'What window safety rule should you remember on a flight?'),
            back: q(WARN_VI, WARN_EN)
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
