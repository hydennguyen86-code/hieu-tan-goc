/* c8-shoe-polish v1 — Xi đánh giày trét lên thì mờ, chờ khô chà lại thì bóng: vì sao?
 * Nguồn tham khảo (đọc ngày 2026-12-31):
 * - Trung tâm chống độc Hoa Kỳ (Poison Control), poison.org/articles/is-shoe-polish-poisonous-what-to-do-if-it-s-swallowed [trích]: xi có tới 70% dung môi, 20 tới 40% sáp, 2 tới 3% chất màu; dung môi làm sáp loãng để quệt đều và mau khô; độ bóng và khả năng ngăn nước là nhờ sáp; đánh xi chỗ thoáng, đậy nắp kín, rửa tay, cất xa trẻ nhỏ.
 * - Bằng sáng chế US4497919A, patents.google.com/patent/US4497919A/en [trích]: xi sáp pha dung môi khô lại thành lớp mờ, phải chà mới bóng cao.
 * - AN TOÀN: MedlinePlus, medlineplus.gov/ency/article/002788.htm [trích]: nuốt chất đánh bóng có dung môi thì gọi cấp cứu ngay, không tự làm cho ói. Gọi 115 hoặc 113 (QĐ 1166/QĐ-TTg, đang chuyển tiếp).
 * - Tiệm Đánh Giày, youtube.com/watch?v=iE7UFNy1H4M [đọc trọn lời thoại, tiếng Việt]: lau sạch da, trét xi mỏng đều, chờ 10 tới 20 phút rồi chải nhanh bằng bàn chải lông ngựa cho bóng.
 * - How It’s Made, youtube.com/watch?v=zRa0QO1BVaQ [đọc trọn lời thoại, tiếng Anh]: nhà máy đun sáp trộn dung môi và màu, đổ khuôn làm nguội; chải xi lên miếng da thì máy đo thấy độ bóng tăng gấp 2.
 * Quy ước: mọi số trong câu hỏi, bảng bốn xi và trò chơi 1 đều là giả sử (trừ các số thật có nguồn trên).
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', SLATE = '#334155', MUTED = '#64748b';
  var LEATHER = '#78350f', WAX = '#facc15', SOLV = '#bae6fd', BLUE = '#0284c7';
  var LIGHT = '#ea580c', TIN = '#1e293b', LID = '#94a3b8';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|ml|phút|lượt|tháng|giọt|miếng|chiếc|mức|câu|hộp)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (g|ml|minutes|strokes|months|drops|pieces|shoes|levels|sentences|tin)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size, anchor) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK, anchor: anchor });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 700, fill: fill || INK });
  }
  function R(x, y, w, h, fill, stroke, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"'
      + (rx ? ' rx="' + rx + '"' : '')
      + ' fill="' + fill + '"'
      + (stroke ? ' stroke="' + stroke + '" stroke-width="1.5"' : '')
      + (extra ? ' ' + extra : '') + '/>';
  }
  function L(x1, y1, x2, y2, stroke, w, dash) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + stroke
      + '" stroke-width="' + (w || 2) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
  }
  function arr(x1, y1, x2, y2, col, w) { return S.arrow(x1, y1, x2, y2, col || SLATE, w || 3); }

  function leatherBase(x, y, w, h) {
    var pts = [];
    var step = 16;
    for (var px = x; px <= x + w; px += step) {
      pts.push(px + ',' + y);
      if (px + step / 2 < x + w) pts.push((px + step / 2) + ',' + (y + 9));
    }
    pts.push((x + w) + ',' + (y + h));
    pts.push(x + ',' + (y + h));
    return '<polygon points="' + pts.join(' ') + '" fill="' + LEATHER + '" stroke="#451a03" stroke-width="1.4"/>';
  }
  function polishTin(cx, cy, open) {
    var s = '<ellipse cx="' + cx + '" cy="' + (cy + 16) + '" rx="34" ry="11" fill="' + TIN + '" stroke="' + INK + '" stroke-width="1.4"/>';
    s += R(cx - 34, cy, 68, 16, TIN, INK, 2);
    s += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="34" ry="11" fill="' + (open ? '#475569' : LID) + '" stroke="' + INK + '" stroke-width="1.4"/>';
    if (open) {
      s += '<ellipse cx="' + (cx + 42) + '" cy="' + (cy + 12) + '" rx="26" ry="8" fill="' + LID + '" stroke="' + SLATE + '" stroke-width="1.3"/>';
    }
    return s;
  }
  function brush(x, y) {
    var s = R(x, y, 76, 16, LEATHER, '#451a03', 4);
    s += R(x + 4, y + 16, 68, 14, LID, '#475569', 2);
    for (var i = 0; i < 6; i++) {
      s += L(x + 12 + i * 10, y + 16, x + 12 + i * 10, y + 30, '#475569', 1.2);
    }
    return s;
  }

  /* ===== Figures ===== */
  var figHook = card(
    lab(100, 26, 'Vừa trét xi', 'Just applied', SLATE, 22)
    + '<ellipse cx="100" cy="112" rx="64" ry="26" fill="#475569" stroke="' + INK + '" stroke-width="1.6"/>'
    + L(200, 14, 200, 184, '#cbd5e1', 1.6)
    + lab(300, 26, 'Chờ rồi chà', 'Dry then buff', '#15803d', 22)
    + '<ellipse cx="300" cy="112" rx="64" ry="26" fill="' + TIN + '" stroke="' + INK + '" stroke-width="1.6"/>'
    + '<path d="M 264 102 Q 294 90 326 100" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>'
    + lab(200, 214, 'Sao lúc nãy mờ mà giờ bóng?', 'Why dull at first, shiny later?', INK, 22),
    256
  );

  var figWaxSolvent = card(
    R(24, 24, 352, 118, SOLV, '#38bdf8', 8)
    + '<circle cx="84" cy="64" r="9" fill="' + WAX + '" stroke="#ca8a04" stroke-width="1.4"/>'
    + '<circle cx="148" cy="96" r="9" fill="' + WAX + '" stroke="#ca8a04" stroke-width="1.4"/>'
    + '<circle cx="212" cy="66" r="9" fill="' + WAX + '" stroke="#ca8a04" stroke-width="1.4"/>'
    + '<circle cx="276" cy="98" r="9" fill="' + WAX + '" stroke="#ca8a04" stroke-width="1.4"/>'
    + '<circle cx="324" cy="64" r="9" fill="' + WAX + '" stroke="#ca8a04" stroke-width="1.4"/>'
    + '<circle cx="118" cy="112" r="5" fill="#1e293b"/><circle cx="246" cy="110" r="5" fill="#1e293b"/>'
    + lab(200, 168, 'Sáp vàng tan trong dung môi', 'Wax dissolves in solvent', '#075985', 22)
    + lab(200, 214, 'Nhờ vậy xi mềm dễ quệt mỏng', 'So polish spreads thinly', INK, 22),
    256
  );

  var figFillEvap = card(
    R(24, 18, 352, 124, '#f8fafc', '#94a3b8', 8)
    + R(24, 88, 352, 24, SOLV, null, 2)
    + leatherBase(24, 102, 352, 40)
    + '<circle cx="82" cy="100" r="4.5" fill="' + WAX + '"/><circle cx="146" cy="100" r="4.5" fill="' + WAX + '"/>'
    + '<circle cx="210" cy="100" r="4.5" fill="' + WAX + '"/><circle cx="274" cy="100" r="4.5" fill="' + WAX + '"/>'
    + '<circle cx="338" cy="100" r="4.5" fill="' + WAX + '"/>'
    + arr(110, 82, 110, 34, BLUE, 3) + arr(200, 82, 200, 34, BLUE, 3) + arr(290, 82, 290, 34, BLUE, 3)
    + lab(200, 168, 'Dung môi bay lên khỏi lớp xi', 'Solvent evaporates away', BLUE, 22)
    + lab(200, 214, 'Sáp ở lại lấp các chỗ lõm', 'Wax stays inside tiny dents', INK, 22),
    256
  );

  var figBumpyDull = card(
    R(24, 18, 352, 124, '#f8fafc', '#94a3b8', 8)
    + '<polygon points="24,96 56,88 92,98 132,86 172,97 212,87 252,98 292,86 332,96 376,90 376,114 24,114" fill="' + WAX + '" stroke="#ca8a04" stroke-width="1.3"/>'
    + leatherBase(24, 108, 352, 34)
    + arr(100, 30, 130, 84, LIGHT, 2.6) + arr(132, 84, 184, 34, LIGHT, 2.6)
    + arr(196, 30, 220, 84, LIGHT, 2.6) + arr(222, 84, 296, 54, LIGHT, 2.6)
    + arr(276, 30, 296, 84, LIGHT, 2.6) + arr(298, 84, 260, 32, LIGHT, 2.6)
    + lab(200, 168, 'Mặt sáp gợn: tia dội tán', 'Bumpy wax scatters light', '#c2410c', 22)
    + lab(200, 214, 'Nên vừa khô mặt da trông mờ', 'So dried wax looks dull', INK, 22),
    256
  );

  var figFlatShiny = card(
    R(24, 18, 352, 124, '#f8fafc', '#94a3b8', 8)
    + R(24, 92, 352, 22, WAX, '#ca8a04', 2)
    + leatherBase(24, 108, 352, 34)
    + brush(284, 58)
    + arr(68, 30, 104, 88, LIGHT, 2.6) + arr(106, 88, 142, 30, LIGHT, 2.6)
    + arr(138, 30, 174, 88, LIGHT, 2.6) + arr(176, 88, 212, 30, LIGHT, 2.6)
    + arr(208, 30, 244, 88, LIGHT, 2.6) + arr(246, 88, 282, 30, LIGHT, 2.6)
    + lab(200, 168, 'Chà phẳng: tia sáng dội đều', 'Buffed flat: parallel rays', '#15803d', 22)
    + lab(200, 214, 'Vẫn là sáp, biến đổi vật lí', 'Still wax: physical change', INK, 22),
    256
  );

  /* figRealNum: exact prompt geometry (y=62 h=58 text y=86; y=132 h=58 text y=154; height 208) */
  var figRealNum = card(
    lab(200, 26, 'Số thật từ tài liệu, nhà máy', 'Real figures from studies', INK, 22)
    + R(14, 62, 372, 58, '#eff6ff', BLUE, 8)
    + lab(200, 86, 'Dung môi: tới 70%', 'Solvent: up to 70%', '#075985', 22)
    + R(14, 132, 372, 58, '#f0fdf4', '#16a34a', 8)
    + lab(200, 154, 'Sáp 20–40%, màu 2–3%', 'Wax 20–40%, dye 2–3%', '#166534', 22),
    208
  );

  var figNoNewSub = card(
    R(24, 24, 152, 114, SOLV, '#38bdf8', 8)
    + '<circle cx="72" cy="74" r="8" fill="' + WAX + '"/><circle cx="118" cy="96" r="8" fill="' + WAX + '"/>'
    + arr(182, 82, 218, 82, SLATE, 3)
    + R(224, 24, 152, 114, '#f8fafc', '#94a3b8', 8)
    + R(232, 92, 136, 38, WAX, '#ca8a04', 4)
    + arr(272, 78, 272, 38, BLUE, 2.8) + arr(328, 78, 328, 38, BLUE, 2.8)
    + lab(200, 168, 'Chỉ tách dung môi khỏi sáp', 'Just separating solvent', SLATE, 22)
    + lab(200, 214, 'Không sinh ra chất mới nào', 'No new substance forms', INK, 22),
    256
  );

  /* Question figures — neutral frames, single ? */
  var figC1 = card(
    polishTin(100, 62, false)
    + lab(100, 132, 'Hộp A: kín', 'Tin A: shut', SLATE, 22)
    + L(200, 14, 200, 180, '#cbd5e1', 1.6)
    + polishTin(282, 62, true)
    + lab(300, 132, 'Hộp B: hở', 'Tin B: open', SLATE, 22)
    + lab(200, 214, 'Sao hộp B khô và nhẹ đi?', 'Why dry and lighter?', INK, 22),
    256
  );

  var figC2 = card(
    R(24, 34, 76, 74, '#f1f5f9', '#94a3b8', 6) + same(62, 80, '1', SLATE, 22)
    + R(116, 34, 76, 74, '#f1f5f9', '#94a3b8', 6) + same(154, 80, '2', SLATE, 22)
    + R(208, 34, 76, 74, '#f1f5f9', '#94a3b8', 6) + same(246, 80, '3', SLATE, 22)
    + R(300, 34, 76, 74, '#f1f5f9', '#94a3b8', 6) + same(338, 80, '4', SLATE, 22)
    + lab(200, 146, '4 mức chờ khô khác nhau', '4 drying times tested', SLATE, 22)
    + lab(200, 214, 'Cách thử nào chắc nhất?', 'Which test is best?', INK, 22),
    256
  );

  var figP1 = card(
    R(24, 34, 72, 66, '#f1f5f9', '#94a3b8', 6) + lab(60, 136, 'Sơn', 'Polish', SLATE, 22)
    + L(105, 20, 105, 168, '#cbd5e1', 1.4)
    + R(116, 34, 72, 66, '#f1f5f9', '#94a3b8', 6) + lab(152, 136, 'Đá', 'Ice', SLATE, 22)
    + L(200, 20, 200, 168, '#cbd5e1', 1.4)
    + R(212, 34, 72, 66, '#f1f5f9', '#94a3b8', 6) + lab(247, 136, 'Cát', 'Sand', SLATE, 22)
    + L(295, 20, 295, 168, '#cbd5e1', 1.4)
    + R(306, 34, 72, 66, '#f1f5f9', '#94a3b8', 6) + lab(344, 136, 'Trà', 'Tea', SLATE, 22)
    + lab(200, 214, 'Chuyện nào giống xi khô?', 'Which matches drying?', INK, 22),
    256
  );

  var figP2 = card(
    R(24, 24, 352, 92, '#f8fafc', '#94a3b8', 8)
    + R(60, 56, 280, 32, WAX, '#ca8a04', 4)
    + leatherBase(60, 86, 280, 28)
    + lab(200, 152, 'Khoa: Trét dày càng bóng', 'Khoa: Thicker shines more', SLATE, 22)
    + lab(200, 214, 'Bạn Khoa nhầm ở đâu?', 'Where is Khoa wrong?', INK, 22),
    256
  );

  var figP3 = card(
    R(24, 18, 352, 118, '#f8fafc', '#94a3b8', 8)
    + R(24, 96, 352, 16, WAX, '#ca8a04', 2)
    + leatherBase(24, 110, 352, 26)
    + '<circle cx="110" cy="48" r="6" fill="' + BLUE + '"/><circle cx="196" cy="42" r="6" fill="' + BLUE + '"/>'
    + '<circle cx="282" cy="52" r="6" fill="' + BLUE + '"/>'
    + lab(200, 168, 'Giày đã đánh xi gặp mưa phùn', 'Polished shoe in drizzle', SLATE, 22)
    + lab(200, 214, 'Chuyện gì dễ thấy nhất?', 'What is most likely seen?', INK, 22),
    256
  );

  /* figP4: strictly NO 41, 39, 20, 13, 52 */
  var figP4 = card(
    R(10, 18, 184, 68, '#f8fafc', '#94a3b8', 8, 'class="p4-tile"')
    + lab(102, 44, 'Hộp 80 g', '80 g tin', SLATE, 22)
    + R(206, 18, 184, 68, '#f8fafc', '#94a3b8', 8, 'class="p4-tile"')
    + lab(298, 44, '65% dung môi', '65% solvent', SLATE, 22)
    + R(10, 102, 184, 68, '#f8fafc', '#94a3b8', 8, 'class="p4-tile"')
    + lab(102, 128, 'Bay mất 75%', '75% gone', SLATE, 22)
    + R(206, 102, 184, 68, '#f8fafc', '#94a3b8', 8, 'class="p4-tile"')
    + lab(298, 128, 'Còn mấy g?', 'Grams left?', SLATE, 22)
    + lab(200, 214, 'Xi còn lại bao nhiêu g?', 'How many g of polish left?', INK, 22),
    256
  );

  var figP5 = card(
    R(18, 44, 62, 62, '#f8fafc', '#94a3b8', 8) + same(49, 84, '1', SLATE, 24)
    + R(93, 44, 62, 62, '#f8fafc', '#94a3b8', 8) + same(124, 84, '2', SLATE, 24)
    + R(168, 44, 62, 62, '#f8fafc', '#94a3b8', 8) + same(199, 84, '3', SLATE, 24)
    + R(243, 44, 62, 62, '#f8fafc', '#94a3b8', 8) + same(274, 84, '4', SLATE, 24)
    + R(318, 44, 62, 62, '#f8fafc', '#94a3b8', 8) + same(349, 84, '5', SLATE, 24),
    150
  );

  var P6_ROWS = [
    ['A', '4', '96'],
    ['B', '57', '18'],
    ['C', '9', '45'],
    ['D', '31', '72']
  ];
  var figP6 = card(
    lab(200, 26, 'Loại nào hợp cả hai mức?', 'Which fits both limits?', INK, 22)
    + R(14, 60, 372, 56, '#f1f5f9', '#94a3b8', 6)
    + lab(60, 84, 'Loại', 'Type', SLATE, 22)
    + lab(184, 84, 'Khô (ph)', 'Dry (m)', SLATE, 22)
    + lab(312, 84, 'Giá (k)', 'Price', SLATE, 22)
    + P6_ROWS.map(function (r, i) {
      var y0 = 124 + i * 58;
      return R(14, y0, 372, 50, '#ffffff', '#94a3b8', 6, 'class="trow" data-type="' + r[0] + '" data-dry="' + r[1] + '" data-price="' + r[2] + '"')
        + same(60, y0 + 33, r[0], INK, 22)
        + same(184, y0 + 33, r[1], SLATE, 22)
        + same(312, y0 + 33, r[2], SLATE, 22);
    }).join(''),
    364
  );

  var figA1 = card(
    R(24, 24, 152, 108, '#f8fafc', '#94a3b8', 6)
    + brush(62, 58)
    + lab(100, 162, 'Trước: khô', 'Before', SLATE, 22)
    + L(200, 18, 200, 180, '#cbd5e1', 1.6)
    + R(224, 24, 152, 108, '#f8fafc', '#94a3b8', 6)
    + R(262, 54, 76, 50, '#e2e8f0', '#64748b', 4) + L(300, 54, 300, 104, '#94a3b8', 1.6)
    + lab(300, 162, 'Tuần này', 'This week', SLATE, 22)
    + lab(200, 214, 'Nghi gì và kiểm ra sao?', 'Suspect and test?', INK, 22),
    256
  );

  var figA2 = card(
    R(24, 24, 152, 108, '#f8fafc', '#94a3b8', 6)
    + R(44, 88, 112, 10, WAX, '#ca8a04', 2)
    + R(44, 98, 112, 20, LEATHER, '#451a03', 2)
    + '<circle cx="100" cy="56" r="8" fill="' + BLUE + '"/>'
    + lab(100, 162, 'Có xi', 'Polished', SLATE, 22)
    + L(200, 18, 200, 180, '#cbd5e1', 1.6)
    + R(224, 24, 152, 108, '#f8fafc', '#94a3b8', 6)
    + R(244, 98, 112, 20, LEATHER, '#451a03', 2)
    + '<circle cx="300" cy="56" r="8" fill="' + BLUE + '"/>'
    + lab(300, 162, 'Không xi', 'Plain', SLATE, 22)
    + lab(200, 214, 'So thấm nước sao công bằng?', 'How to compare fairly?', INK, 22),
    256
  );

  /* figA3: strictly neutral greyscale, NO polish tin near a face */
  var figA3 = card(
    R(40, 24, 320, 114, '#f1f5f9', '#94a3b8', 8)
    + '<ellipse cx="200" cy="86" rx="46" ry="15" fill="#475569" stroke="' + INK + '" stroke-width="1.6"/>'
    + '<ellipse cx="268" cy="96" rx="34" ry="11" fill="#cbd5e1" stroke="#475569" stroke-width="1.4"/>'
    + lab(200, 166, 'Hộp xi mở nắp trên bàn', 'Open polish tin on table', SLATE, 22)
    + lab(200, 214, 'Em nhỏ định nghịch: làm gì?', 'Child reaches: what now?', INK, 22),
    256
  );

  var figSummary = card(
    lab(200, 26, 'Đánh xi rồi chà sao bóng?', 'Why buffing polish shines', INK, 22)
    + lab(72, 92, 'Trét xi', 'Thin coat', '#075985', 22)
    + lab(72, 148, 'Lấp lõm', 'Fills', SLATE, 22)
    + lab(72, 204, 'Dung môi', 'Solvent', SLATE, 22)
    + L(136, 66, 136, 232, '#cbd5e1', 1.5)
    + lab(200, 92, 'Chờ khô', 'Let dry', '#ca8a04', 22)
    + lab(200, 148, 'Bay hơi', 'Evaporates', SLATE, 22)
    + lab(200, 204, 'Mặt gợn', 'Dull top', SLATE, 22)
    + L(264, 66, 264, 232, '#cbd5e1', 1.5)
    + lab(332, 92, 'Chà đều', 'Buff flat', '#15803d', 22)
    + lab(332, 148, 'Dội đều', 'Even rays', SLATE, 22)
    + lab(332, 204, 'Vật lí', 'Physical', SLATE, 22),
    256
  );

  var altFill = q('Mặt cắt da giày nâu đất lồi lõm phủ lớp dung môi xanh nhạt có chấm sáp vàng, mũi tên xanh dương chỉ dung môi bay lên.',
    'Cross-section of bumpy brown leather with yellow wax dots in light blue solvent and blue arrows showing solvent evaporating.');
  var altFlat = q('Lớp sáp vàng lấp chỗ lõm được bàn chải vuốt phẳng mặt trên, các tia sáng cam dội lên song song nhau.',
    'Yellow wax filling dents is smoothed flat by a brush so orange light rays bounce off in parallel.');
  var altNoNew = q('Bên trái là sáp tan trong dung môi, mũi tên sang phải là dung môi bay lên còn lớp sáp vàng ở lại, không có chất mới.',
    'Wax dissolved in solvent on the left turns into evaporating solvent and remaining yellow wax on the right, with no new substance.');

  function mc(id, kind, prompt, options, explain, figure) {
    var o = {
      id: id, type: 'mcq', kind: kind, prompt: prompt,
      options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }),
      explain: explain
    };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c8-shoe-polish',
    version: 1,
    minutes: 30,
    summary: q(
      'Bài mở rộng về dung dịch: sao xi đánh giày vừa trét thì mờ, chờ khô chà lại thì bóng?',
      'An extension on solutions: why does shoe polish go on dull, then shine when buffed?'
    ),
    terms: [
      q('dung dịch', 'solution'),
      q('dung môi', 'solvent'),
      q('chất tan', 'solute'),
      q('hoà tan', 'dissolve'),
      q('bay hơi', 'evaporate'),
      q('biến đổi vật lí', 'physical change'),
      q('chất mới', 'new substance')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Tiệm Đánh Giày', verified: '2027-01-02', title: q('Cách đánh xi sáp cho giày da bóng lên', 'How to wax polish leather shoes to a shine (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=iE7UFNy1H4M' },
      { kind: 'video', lang: 'en', source: 'How It’s Made', verified: '2027-01-02', title: q('Nhà máy làm xi đánh giày ra sao? (tiếng Anh)', 'How a factory makes shoe polish'), url: 'https://www.youtube.com/watch?v=zRa0QO1BVaQ' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Sáng mai đi đám cưới, ba đem đôi giày da đen ra trước hiên đánh xi. Ba quệt một lớp mỏng lên, ủa, giày đang hơi bóng lại thành mờ xỉn hơn lúc chưa đánh. Ba không chà liền mà đi pha li cà phê. Chừng mười lăm phút sau ba cầm bàn chải chà qua lại, đôi giày sáng lên soi được cả bóng cửa. Xi vẫn là xi đó, sao lúc nãy mờ mà giờ bóng?',
          'Before a wedding tomorrow, Dad brings his black leather shoes onto the porch to polish them. After one thin coat, the shoes turn duller than before. He waits fifteen minutes while making coffee, then buffs them with a brush until they gleam like a mirror. Same polish—why dull at first and shiny after?'
        ),
        prompt: q('Theo con, chuyện gì đã xảy ra giữa lúc mới trét xi và lúc chà bóng?', 'What do you think happened between spreading the polish and buffing it to a shine?'),
        figure: {
          svg: figHook,
          alt: q('Hai nửa hình: bên trái mặt da vừa trét xi trông xám mờ, bên phải sau khi chờ khô và chà thì đen bóng có vệt sáng, kèm câu hỏi vì sao.',
            'Two halves: dull grey-black leather right after polishing on the left, glossy black leather with a bright gleam after drying and buffing on the right, asking why.')
        },
        options: [
          { text: q('Chất phát sáng trong xi cần mười lăm phút ngoài trời mới bắt đầu bật sáng lên được', 'A glow chemical inside the polish needs fifteen minutes outdoors before it switches on') },
          { text: q('Dung môi bay bớt đi để sáp cứng lại, rồi bàn chải vuốt mặt sáp cho thật phẳng', 'The solvent evaporates so the wax firms up, then the brush smooths the wax flat') },
          { text: q('Sáp phản ứng mạnh với không khí rồi biến thành một lớp kính trong suốt phủ ngoài da', 'The wax reacts with air and turns into a thin layer of clear glass on the leather') }
        ],
        answer: 1,
        reveal: q(
          'Xi dạng sáp gồm sáp và màu hoà tan trong dung môi kiểu dầu. Chờ khô để dung môi bay hơi, sáp cứng lại lấp chỗ lõm; rồi chà phẳng mặt sáp giúp ánh sáng dội đều nên nhìn bóng.',
          'Wax shoe polish has wax and dye dissolved in an oil-like solvent. Waiting lets the solvent evaporate so wax firms up in tiny dents; buffing smooths the wax so light reflects evenly.'
        )
      },
      explore: {
        intro: q(
          'Con thử hai trò đoán trước. Mọi tình huống ở trò 1 đều là giả sử để tập suy luận. Đoán xong hình mới hiện kết quả; mỗi câu chỉ tính lần đoán đầu.',
          'Try two guess-first games. Every scenario in Game 1 is assumed for reasoning practice. Results show only after you guess; only your first try counts.'
        ),
        widget: 'c8-shoe-polish/lab',
        tasks: [
          { id: 'c8xd-t1', auto: true, text: q('Mở Xi khô chậm hơn hay mau hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does the polish dry slower or faster? Get 4 cases right on the first try.') },
          { id: 'c8xd-t2', auto: true, text: q('Mở Nó tan trong gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does it dissolve in? Get 4 cases right on the first try.') },
          { id: 'c8xd-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao phải chờ một lúc sau khi trét xi rồi mới chà?', 'Answer for yourself, then tick: why wait a while after spreading polish before buffing?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ dung dịch sáp tới mặt da bóng', 'From wax solution to a shiny surface'),
            items: [
              {
                svg: figWaxSolvent,
                alt: q('Các chấm sáp vàng và hạt màu đen hoà tan trong nền dung môi xanh nhạt giúp xi mềm dễ quệt.',
                  'Yellow wax dots and black dye specks dissolved in light blue solvent so the polish spreads easily.'),
                text: q('Xi đánh giày dạng sáp là sáp và chất màu trộn trong dung môi kiểu dầu (xi nước và xi kem khác).',
                  'Wax shoe polish mixes wax and dye in an oil-like solvent (liquid and cream polishes differ).')
              },
              {
                svg: figFillEvap, alt: altFill,
                text: q('Sáp tan trong dung môi này, chảy vô chỗ lõm li ti trên mặt da rồi dung môi bay hơi.',
                  'Wax dissolves in this solvent, flowing into tiny leather dents before the solvent evaporates.')
              },
              {
                svg: figBumpyDull,
                alt: q('Lớp sáp vàng khô trên da nâu còn gợn sóng nên tia sáng cam dội ra nhiều hướng, nhìn mờ.',
                  'Dried yellow wax on brown leather has a bumpy top, scattering orange light rays so it looks dull.'),
                text: q('Dung môi bay đi, sáp cứng dần lấp chỗ lõm; mặt sáp còn gợn làm ánh sáng dội lung tung, mờ.',
                  'Once solvent leaves, wax hardens in the dents; its bumpy top scatters light, making it look dull.')
              },
              {
                svg: figFlatShiny, alt: altFlat,
                text: q('Chà bàn chải vuốt phẳng mặt sáp để ánh sáng dội cùng hướng nên bóng; là biến đổi vật lí.',
                  'Buffing smooths the wax flat so light bounces evenly to shine; this is a physical change.')
              }
            ]
          },
          {
            type: 'check',
            question: mc('c8xd-c1', 'explain',
              q('Giả sử hai hộp xi y nhau, cân nặng bằng nhau. Hộp A đậy kín. Hộp B quên đậy nắp 2 tháng: xi khô nứt, nhẹ hơn hộp A. Vì sao?',
                'Suppose two identical polish tins start at the same mass. Tin A stays shut. Tin B sits open for 2 months: hard, cracked, and lighter than tin A. Why?'),
              [
                [q('Phần sáp trong hộp đã bay hơi hết ra ngoài nên chỉ còn lại chất màu đen', 'All of the wax evaporated out of the tin, leaving only the black dye behind'),
                  q('Trong hộp xi, thành phần nào dễ bay hơi ra không khí, còn thành phần nào ở lại tạo mảng khô cứng?', 'Which ingredient in polish easily evaporates into air, and which stays behind as a hard solid?')],
                [q('Hơi ẩm ngoài không khí chui vô hộp làm sáp đông cứng thành từng mảnh', 'Moisture from the air entered the tin and froze the wax into hard chunks'),
                  q('Nếu hơi ẩm chui thêm vô hộp thì hộp B phải nặng hơn hay nhẹ hơn hộp A?', 'If extra moisture entered the tin, would tin B weigh more or less than tin A?')],
                [q('Dung môi đã bay hơi ra ngoài, còn sáp và màu ở lại nên khô và nhẹ đi', 'The solvent evaporated away, leaving wax and dye behind, dry and lighter'),
                  q('Dung môi lỏng thoát ra không khí làm giảm khối lượng hộp và để lại khối sáp khô cứng.', 'Liquid solvent escaped into the air, lowering mass and leaving hard dry wax behind.'), true],
                [q('Sáp gặp không khí đã biến đổi thành một chất mới khác nhẹ hơn trước', 'The wax reacted with air and turned into a brand-new lighter substance'),
                  q('Nếu sáp đổi thành chất mới thì phần nhẹ đi đã biến đi đâu?', 'If the wax became something new, where did the missing mass go?')]
              ],
              q('Hộp mở nắp lâu ngày khiến dung môi bên trong bay hơi ra không khí. Phần sáp và chất màu ở lại không còn dung môi làm mềm nên khô nứt, đồng thời khối lượng giảm đi.',
                'Leaving the lid off lets the liquid solvent evaporate into the air. The wax and dye stay behind without solvent to soften them, turning hard, cracked, and lighter.'),
              {
                svg: figC1,
                alt: q('Hai hộp xi đen: bên trái hộp A đậy nắp kín, bên phải hộp B mở nắp để hở, kèm câu hỏi vì sao hộp B khô và nhẹ đi.', 'Two black polish tins: tin A on the left is shut, tin B on the right is open, asking why tin B is dry and lighter.')
              })
          },
          {
            type: 'callout', kind: 'myth',
            text: q('“Giày bóng là nhờ xi có chất phát sáng.” Không: độ bóng đến từ mặt sáp được chà phẳng để ánh sáng dội đều.',
              '“Shoes shine because polish glows.” No: shine comes from buffing the wax smooth so light reflects evenly.')
          },
          {
            type: 'callout', kind: 'myth',
            text: q('“Sáp không tan trong nước nghĩa là không tan trong gì hết.” Không: sáp tan được trong dung môi kiểu dầu.',
              '“Wax will not dissolve in water, so nothing dissolves it.” No: wax dissolves in oil-like solvents.')
          },
          {
            type: 'chain',
            title: q('Số thật trong hộp xi và chuyện không sinh chất mới', 'Real numbers in polish and no new substance'),
            items: [
              {
                svg: figRealNum,
                alt: q('Hai khung số thật: xi sáp có tới 70% dung môi, 20 tới 40% sáp, 2 tới 3% chất màu; chải xong độ bóng đo được tăng gấp 2.',
                  'Two real-number cards: up to 70% solvent, 20–40% wax, 2–3% dye; measured shine doubles after buffing.'),
                text: q('Số thật: xi dạng sáp có tới chừng 70% dung môi, 20 tới 40% sáp, 2 tới 3% chất màu.',
                  'Real figures: wax polish has up to about 70% solvent, 20 to 40% wax, and 2 to 3% dye.')
              },
              {
                svg: figFlatShiny, alt: altFlat,
                text: q('Ở một nhà máy, máy đo thấy miếng da sau khi đánh xi và chải có độ bóng tăng gấp 2.',
                  'At a polish factory, a gloss meter showed leather shine doubled after polishing and buffing.')
              },
              {
                svg: figNoNewSub, alt: altNoNew,
                text: q('Đánh xi chỉ là tách dung môi khỏi dung dịch và vuốt phẳng sáp; sáp vẫn là sáp, không có chất mới.',
                  'Polishing only separates solvent from the solution and smooths the wax; no new substance forms.')
              }
            ]
          },
          {
            type: 'check',
            question: mc('c8xd-c2', 'real-world',
              q('Giả sử muốn kiểm riêng SỐ PHÚT CHỜ KHÔ có làm giày bóng hơn không. Cách nào chắc nhất?',
                'Suppose you want to test whether DRYING TIME alone makes shoes shinier. Which test is most reliable?'),
              [
                [q('4 mức chờ khô, mỗi mức 3 miếng da cùng kiểu, mỗi miếng 1 g xi, chải 50 lượt, đo bóng bằng máy', '4 drying times, 3 matching leather pieces each, 1 g polish each, 50 brush strokes, meter-measured'),
                  q('Giữ cố định kiểu da, lượng xi, số lượt chải, lặp 3 miếng mỗi mức và đo bằng máy tách riêng ảnh hưởng thời gian chờ.', 'Holding leather, polish mass, and strokes fixed with 3 repeats and a meter isolates drying time cleanly.'), true],
                [q('4 mức chờ khô nhưng mỗi mức lại thử bằng một hộp xi khác nhau cho phong phú kết quả', '4 drying times, but use a different brand of polish at each time for wider variety'),
                  q('Đổi cả hộp xi lẫn thời gian chờ thì sao biết độ bóng thay đổi do chờ lâu hay do xi khác?', 'Changing both polish and drying time mixes two causes. How could you tell which one changed the shine?')],
                [q('Chọn một mức chờ khô cố định rồi quệt xi lên 4 miếng da khác nhau để so sánh độ bóng', 'Keep one fixed drying time and spread polish on 4 different kinds of leather to compare shine'),
                  q('Số phút chờ có đổi không, hay chỉ miếng da đổi?', 'Does the waiting time change here, or only the leather?')],
                [q('4 mức chờ khô, mỗi mức chỉ làm đúng 1 miếng da rồi nghiêng dưới đèn nhìn bằng mắt chấm điểm', '4 drying times with just 1 leather piece each, tilting under a lamp to judge shine by eye'),
                  q('Nếu miếng da đó tình cờ bóng sẵn thì sao, và mắt hai người chấm có giống nhau không?', 'What if that piece was shiny already, and would two people score it the same?')]
              ],
              q('Thử 4 mức chờ khô với mỗi mức 3 miếng da cùng kiểu, cùng 1 g xi, cùng 50 lượt chải rồi đo bằng máy giúp giữ mọi yếu tố khác như nhau và giảm sai số.',
                'Testing 4 drying times on 3 identical leather pieces each, with 1 g polish, 50 brush strokes, and a gloss meter keeps every other variable fixed and cuts error.'),
              {
                svg: figC2,
                alt: q('Bốn ô đánh số 1, 2, 3, 4 đại diện bốn mức thời gian chờ khô, kèm câu hỏi cách thử nào chắc nhất.',
                  'Four numbered boxes 1 to 4 representing four drying times, asking which test is most reliable.')
              })
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Xi đánh giày dễ cháy: để xa lửa, mở cửa cho thoáng. Lỡ nuốt hay khó thở: đừng làm ói, kêu người lớn, gọi 115 hoặc 113 ngay.',
              'Shoe polish is flammable: keep away from fire, open windows. If swallowed or breathing is hard: do not induce vomiting, tell an adult, call 115 or 113.')
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummary,
          alt: q('Sơ đồ ba bước: trét mỏng để dung môi đưa sáp lấp chỗ lõm; chờ khô cho dung môi bay hơi để lại mặt gợn; chà phẳng cho ánh sáng dội đều, biến đổi vật lí.',
            'Three-step summary: thin coat fills dents via solvent; drying evaporates solvent leaving a bumpy top; buffing flattens wax for even rays in a physical change.')
        },
        keyPoints: [
          { svg: figFillEvap, alt: altFill, text: q('Sáp tan trong dung môi, lấp chỗ lõm rồi dung môi bay hơi.', 'Wax dissolves in oil solvent, fills dents, then the solvent evaporates.') },
          { svg: figFlatShiny, alt: altFlat, text: q('Chà bàn chải vuốt phẳng mặt sáp để ánh sáng dội đều nên bóng.', 'Buffing smooths the wax flat so light reflects evenly to shine.') },
          { svg: figNoNewSub, alt: altNoNew, text: q('Đánh xi là biến đổi vật lí, sáp không thành chất mới.', 'Polishing is a physical change; wax makes no new substance.') }
        ],
        links: [
          { lesson: 'c8-solutions', note: q('Ôn lại dung dịch, chất tan và dung môi trong KHTN 8.', 'Review solutions, solutes, and solvents in Grade 8 science.') },
          { lesson: 'c8-reactions', note: q('Ôn phân biệt biến đổi vật lí và biến đổi hoá học.', 'Review how physical changes differ from chemical reactions.') }
        ]
      },
      practice: {
        questions: [
          mc('c8xd-p1', 'connect',
            q('Nối với bài Dung dịch: chuyện nào cũng có dung môi bay hơi đi, để lại chất tan thành một lớp mỏng bám trên bề mặt?',
              'Connecting to Solutions: which case also has a solvent evaporating away, leaving the solute behind as a thin solid coat?'),
            [
              [q('Cục nước đá để trong li chảy dần thành nước lỏng', 'An ice cube in a glass melting slowly into liquid water'),
                q('Trong li nước đá có chất nào bay đi để lại một lớp mỏng không?', 'Does anything leave the ice and leave a thin coat behind?')],
              [q('Sơn móng tay ướt quệt lên rồi khô cứng bám trên móng', 'Wet nail polish brushed on and drying into a hard coat'),
                q('Dung môi trong sơn bay hơi ra không khí, để lại lớp chất tan và màu khô bám trên móng.', 'The solvent in nail polish evaporates into air, leaving the solid resin and colour behind.'), true],
              [q('Hạt cát khuấy lên rồi lắng dần xuống dưới đáy xô nước', 'Sand grains stirred up and settling back to the bucket floor'),
                q('Cát có tan trong nước không?', 'Does sand dissolve in water?')],
              [q('Muỗng đường khuấy tan hết trong li trà nóng rồi uống', 'A spoon of sugar dissolving completely in hot tea'),
                q('Nước trà đã bay đi chưa, hay đường chỉ mới tan vô?', 'Has the tea evaporated yet, or has the sugar only dissolved?')]
            ],
            q('Giống xi đánh giày dạng sáp, sơn móng tay là dung dịch gồm chất tạo màng và màu trong dung môi dễ bay hơi. Khi dung môi bay đi, chất tan ở lại thành lớp mỏng cứng.',
              'Like wax shoe polish, nail polish dissolves film-formers and colour in a fast-evaporating solvent. As the solvent evaporates, the solute remains as a thin hard coat.'),
            {
              svg: figP1,
              alt: q('Bốn ô trung tính ghi Sơn, Đá, Cát, Trà, kèm câu hỏi chuyện nào giống cách xi đánh giày khô lại.',
                'Four neutral boxes labelled Polish, Ice, Sand, Tea, asking which matches how shoe polish dries.')
            }),
          mc('c8xd-p2', 'find-error',
            q('Bạn Khoa nói: "Trét xi lên giày càng dày thì chà xong giày càng bóng." Bạn Khoa nhầm ở đâu?',
              'Khoa says: "The thicker you spread shoe polish on leather, the shinier it gets when buffed." Where is Khoa wrong?'),
            [
              [q('Lớp xi dày làm sáp tự tan hết vô không khí nên chả còn gì để chà', 'A thick coat makes the wax evaporate into air leaving nothing to buff'),
                q('Sáp hay dung môi là thứ dễ bay hơi?', 'Which one evaporates easily, the wax or the solvent?')],
              [q('Lớp xi dày phản ứng với da thành chất mới xỉn màu nên chà không lên', 'A thick coat reacts with leather into a new dull stuff that will not buff'),
                q('Đánh xi có sinh ra chất mới không?', 'Does polishing make a new substance?')],
              [q('Lớp xi dày làm bàn chải trượt luôn qua mặt da nên không chạm tới sáp', 'A thick coat makes the brush slide right off without touching the wax'),
                q('Bàn chải có chạm vô lớp xi dày đó không?', 'Does the brush still touch that thick coat?')],
              [q('Lớp dày khiến dung môi bên trong khó bay, sáp mềm nên chà bị bết', 'Solvent inside a thick coat cannot escape well, so soft wax smears'),
                q('Dung môi bị kẹt lại làm lớp sáp lâu cứng, chà vào bị bết và gợn nên không phẳng bóng được.', 'Trapped solvent keeps the wax soft, so buffing smears it instead of smoothing it flat.'), true]
            ],
            q('Trét lớp xi quá dày làm dung môi ở sâu bên trong rất khó bay hơi. Lớp sáp còn mềm nên khi chà bàn chải bị bết dính, không vuốt phẳng được, giày lại càng mờ.',
              'A thick layer traps solvent inside so it evaporates poorly. The wax stays soft and smears under the brush instead of smoothing flat, leaving the shoe dull.'),
            {
              svg: figP2,
              alt: q('Hình một lớp sáp vàng rất dày trên mặt da nâu kèm câu nói của bạn Khoa và câu hỏi bạn Khoa nhầm ở đâu.',
                'A very thick yellow wax coat on brown leather with Khoa’s claim, asking where Khoa is wrong.')
            }),
          mc('c8xd-p3', 'what-if',
            q('Giả sử mang đôi giày vừa đánh xi kĩ đi dưới mưa phùn vài phút. Chuyện gì dễ thấy nhất trên mặt da?',
              'Suppose you walk in light drizzle for a few minutes wearing freshly polished leather shoes. What is most likely seen on the leather?'),
            [
              [q('Nước đọng thành giọt rồi lăn bớt đi vì sáp không tan trong nước; mưa lâu vẫn có thể thấm', 'Water beads into drops and rolls off since wax does not dissolve in water; long rain can still soak in'),
                q('Lớp sáp không tan trong nước giúp nước đọng thành giọt lăn bớt đi, làm giày ít thấm nước hơn.', 'Wax does not dissolve in water, so drizzle beads up and rolls off, reducing water soaking.'), true],
              [q('Nước mưa hoà tan ngay lớp sáp thành bọt trắng rồi trôi sạch toàn bộ lớp xi trong vài giây', 'Rainwater dissolves the wax into white foam and washes the whole coat away in seconds'),
                q('Sáp có tan trong nước không?', 'Does wax dissolve in water?')],
              [q('Đôi giày hoàn toàn không bao giờ thấm nước nữa dù có lội ngập sâu qua vũng nước suốt cả giờ', 'The shoes become completely waterproof forever even when wading through deep puddles for an hour'),
                q('Lớp sáp mỏng có bịt kín hết mọi kẽ chỉ của đôi giày không?', 'Does a thin wax coat seal every stitch hole in the shoe?')],
              [q('Nước mưa thấm ngay vô da y như một đôi giày chưa hề đánh xi', 'Rain soaks straight into the leather, just as it would into a shoe that was never polished at any time'),
                q('Vậy lớp sáp phủ trên mặt da có cản nước chút nào không?', 'Would the wax coat on the leather hold back any water at all?')]
            ],
            q('Sáp không tan trong nước nên dưới mưa phùn, nước dễ đọng thành giọt trên mặt sáp rồi lăn bớt đi, giúp da ít thấm hơn. Tuy vậy mưa lâu hay ngập nước thì giày vẫn có thể thấm.',
              'Wax does not dissolve in water, so light drizzle beads up and rolls off, making the leather soak less. Still, heavy rain or puddles can eventually soak in.'),
            {
              svg: figP3,
              alt: q('Giọt nước xanh dương rơi xuống mặt da nâu có lớp sáp vàng bên trên, kèm câu hỏi chuyện gì dễ thấy nhất.',
                'Blue raindrops falling onto brown leather coated with yellow wax, asking what is most likely seen.')
            }),
          {
            id: 'c8xd-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử hộp xi mới nặng 80 g, dung môi chiếm 65% khối lượng, còn lại là sáp và màu. Quên đậy nắp, 75% lượng dung môi bay mất. Xi còn nặng bao nhiêu gam?',
              'Suppose a new polish tin weighs 80 g, with 65% solvent by mass and the rest wax and dye. Left open, 75% of the solvent evaporates. How many grams of polish remain?'),
            figure: {
              svg: figP4,
              alt: q('Bốn ô dữ kiện: hộp 80 g, dung môi 65%, bay mất 75% dung môi, hỏi xi trong hộp còn bao nhiêu g.',
                'Four data tiles: 80 g tin, 65% solvent, 75% of solvent gone, asking how many grams of polish remain.')
            },
            answer: 41, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 39, feedback: q('Số này là phần bay đi hay phần còn trong hộp?', 'Is this the part that left or the part still in the tin?') },
              { value: 20, feedback: q('Sáp và màu có bay đi cùng dung môi không?', 'Do the wax and dye leave together with the solvent?') },
              { value: 13, feedback: q('Trong hộp ngoài dung môi còn lại thì còn gì nữa không?', 'Besides the leftover solvent, is anything else still in the tin?') }
            ],
            hint: q('Con để ý: 75% là của cả hộp xi hay chỉ của phần dung môi?', 'Look closely: is the 75% of the whole tin or only of the solvent?'),
            wrongFeedback: q('Con đọc lại đề: chất nào bay đi, chất nào ở lại, và đề hỏi phần nào?', 'Read it again: what leaves, what stays, and which part does the question ask for?'),
            explain: q('Dung môi lúc đầu là 80 × 65% = 52 g. Lượng dung môi bay mất là 52 × 75% = 39 g. Vậy xi còn lại trong hộp nặng 80 − 39 = 41 g.',
              'Starting solvent is 80 × 65% = 52 g. Evaporated solvent is 52 × 75% = 39 g. So the polish left in the tin weighs 80 − 39 = 41 g.')
          },
          {
            id: 'c8xd-p5', type: 'order', kind: 'explain',
            prompt: q('Sắp đúng thứ tự năm chặng từ lúc trét xi sáp lên giày tới lúc mặt da sáng bóng.', 'Put these five stages from spreading wax polish to a shiny shoe in order.'),
            figure: {
              svg: figP5,
              alt: q('Năm ô số trống 1, 2, 3, 4, 5 để sắp thứ tự năm chặng đánh xi giày.',
                'Five blank numbered boxes 1, 2, 3, 4, 5 for ordering the five shoe-polishing stages.')
            },
            items: [
              { text: q('Quệt một lớp xi mỏng lên mặt da sạch', 'Spread a thin coat of polish onto clean leather') },
              { text: q('Dung dịch sáp chảy vô các chỗ lõm li ti', 'The wax solution flows into the tiny dents') },
              { text: q('Dung môi bay hơi đi ra ngoài không khí', 'The solvent evaporates out into the air') },
              { text: q('Sáp cứng dần, lấp chỗ lõm, mặt còn gợn mờ', 'Wax hardens in the dents, leaving a bumpy dull top') },
              { text: q('Bàn chải vuốt phẳng mặt sáp, giày sáng bóng', 'The brush smooths the wax flat so the shoe shines') }
            ],
            hint: q('Con nghĩ xem việc nào làm xi còn ướt chảy được vô chỗ lõm, rồi chuyện gì xảy ra trước khi chải?', 'Think which step lets wet polish enter the dents, and what must happen before buffing?'),
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            explain: q('Quệt lớp xi mỏng trước để dung dịch sáp chảy vô chỗ lõm; sau đó dung môi bay hơi làm sáp cứng dần nhưng mặt còn gợn mờ; chà bàn chải vuốt phẳng mặt sáp giúp giày bóng.',
              'Spreading a thin coat lets the wax solution fill tiny dents; then solvent evaporates so wax hardens into a bumpy dull coat; finally the brush smooths it flat to shine.')
          },
          mc('c8xd-p6', 'real-world',
            q('Giả sử bảng so bốn hộp xi (khô sau 4 tới 57 phút; giá 18 tới 96 nghìn đồng). Tiệm cần hộp chờ khô nhiều nhất 15 phút và giá nhiều nhất 50 nghìn đồng. Chọn hộp nào?',
              'Suppose the table compares four polishes (dries in 4 to 57 minutes; costs 18 to 96 thousand dong). A shop needs at most 15 minutes drying and at most 50 thousand dong. Which fits?'),
            [
              [q('Loại A', 'Type A'), q('Cột khô thì đạt, còn cột giá thì sao?', 'The drying time passes, but what about the price?')],
              [q('Loại B', 'Type B'), q('Cột giá thì đạt, còn cột khô thì sao?', 'The price passes, but what about the drying time?')],
              [q('Loại C', 'Type C'), q('9 phút ít hơn mức 15 phút, còn 45 nghìn đồng thấp hơn mức 50 nghìn đồng.', '9 minutes is under 15, and 45 thousand dong is under 50.'), true],
              [q('Loại D', 'Type D'), q('31 phút và 72 nghìn đồng có số nào đạt mức tiệm đặt ra không?', 'Do 31 minutes or 72 thousand dong meet either limit?')]
            ],
            q('Loại A giá 96 nghìn (vượt 50); loại B khô 57 phút (vượt 15); loại D vượt cả hai mức (31 phút và 72 nghìn). Chỉ loại C (9 phút và 45 nghìn) hợp cả hai điều kiện.',
              'Type A costs 96 (over 50); type B takes 57 minutes (over 15); type D fails both (31 minutes and 72). Only type C (9 minutes and 45) meets both rules.'),
            {
              svg: figP6,
              alt: q('Bảng trung tính bốn hộp xi A, B, C, D với thời gian chờ khô (4, 57, 9, 31 phút) và giá (96, 18, 45, 72 nghìn), đầu bảng hỏi loại nào hợp cả hai mức.',
                'Neutral table of four polishes A, B, C, D showing drying time (4, 57, 9, 31 min) and price (96, 18, 45, 72k), asking which fits both limits.')
            })
        ]
      },
      apply: {
        intro: q('Mọi tình huống dưới đây đều là giả sử để con tập suy luận khoa học và biết giữ an toàn với hộp xi trong nhà.',
          'All scenarios below are assumed so you can practise scientific reasoning and safe habits around shoe polish at home.'),
        questions: [
          mc('c8xd-a1', 'real-world',
            q('Giả sử tiệm chú Tư tuần này giày đánh xong lốm đốm. Xi, bàn chải, thợ, da đều cũ; chỉ bước lau đổi từ chổi khô sang khăn ướt rồi trét xi liền. Nghi gì và kiểm ra sao?',
              'Suppose Uncle Tu’s shop gets patchy shoes this week. Polish, brush, worker, and leather match; only prep switched from dry brushing to a wet cloth right before polishing. What to suspect and test?'),
            [
              [q('Nghi bàn chải tuần này đã mòn lông; đổi 1 bàn chải mới tinh đánh thử 1 chiếc giày rồi nhìn bằng mắt', 'Suspect the brush bristles wore down; swap in 1 new brush on 1 shoe and check the shine by eye'),
                q('Bàn chải tuần này có khác tuần trước không?', 'Is the brush any different from last week?')],
              [q('Nghi da còn ướt nên sáp bám không đều; 6 chiếc y nhau: 3 lau ướt chờ khô 30 phút, 3 trét liền, cùng xi và lượt chải', 'Suspect damp leather blocks wax; 6 equal shoes: 3 dried 30 minutes, 3 polished at once, same polish'),
                q('So 3 chiếc chờ khô 30 phút với 3 chiếc trét liền khi giữ nguyên xi và số lượt chải sẽ kiểm trực tiếp nguyên nhân da ướt.', 'Comparing 3 shoes dried 30 minutes against 3 polished immediately with identical polish and strokes tests wet leather cleanly.'), true],
              [q('Nghi hộp xi để lâu nên kém đi; mua 3 hộp xi khác nhau, đánh lên 3 đôi giày khác kiểu rồi so xem đôi nào hết đốm', 'Suspect the polish got old; buy 3 different tins, try them on 3 different pairs of shoes and compare the spots'),
                q('Đổi cả xi lẫn giày thì biết đốm do thứ nào?', 'If both polish and shoes change, which one caused the spots?')],
              [q('Nghi trời tuần này mát hơn; chờ hôm nào nóng thì đánh thử 1 chiếc xem có hết đốm không', 'Suspect cooler weather this week; wait for a warm day and polish 1 shoe to see if spots vanish'),
                q('Chỉ 1 chiếc, vào một ngày khác, thì có đủ để chắc chưa?', 'Is 1 shoe on a different day enough to be sure?')]
            ],
            q('Sáp và dung môi kiểu dầu không tan trong nước nên da còn ướt khiến xi bám không đều, gây lốm đốm. Thử 6 chiếc cùng kiểu (3 chiếc chờ khô 30 phút, 3 chiếc trét liền) với cùng lượng xi và lượt chải kiểm chứng rõ ràng.',
              'Wax and oil-like solvent do not mix with water, so damp leather causes patchy polish. Testing 6 identical shoes (3 dried 30 minutes vs 3 polished immediately) with the same polish and strokes verifies this.'),
            {
              svg: figA1,
              alt: q('Hai ô so sánh cách làm của tiệm giày: bên trái trước đây dùng chổi, bên phải tuần này dùng khăn, kèm câu hỏi nghi gì và kiểm ra sao.', 'Two panels compare the shop steps: a brush before on the left, a cloth this week on the right, asking what to suspect and how to test.')
            }),
          mc('c8xd-a2', 'real-world',
            q('Giả sử muốn biết lớp xi có giúp da ít thấm nước hơn không. Cách so nào công bằng nhất?',
              'Suppose you want to test whether a coat of shoe polish helps leather soak up less water. Which comparison is fairest?'),
            [
              [q('Đánh xi lên 1 chiếc giày da bò rồi đi dưới mưa, còn 1 chiếc giày vải để ở nhà không đánh xi', 'Polish 1 cowhide shoe and walk in the rain, leaving 1 unpolished canvas shoe at home'),
                q('Hai chiếc khác nhau mấy thứ ngoài lớp xi?', 'Besides the polish, how many things differ between the two shoes?')],
              [q('Lấy 2 miếng da cùng kiểu, đánh xi 1 miếng rồi đổ nước tuỳ chừng lên cả hai và sờ tay đoán độ ẩm', 'Take 2 matching leather pieces, polish 1, pour random amounts of water on both, and guess wetness by touch'),
                q('Nước nhiều ít khác nhau, tay lại đoán, thì so có chắc không?', 'With uneven water and a guess by touch, is the comparison reliable?')],
              [q('Đánh xi lên 3 miếng da dày và không đánh xi lên 3 miếng da mỏng, rồi nhỏ cùng 2 ml nước chờ 10 phút', 'Polish 3 thick leather pieces and leave 3 thin ones plain, then drop 2 ml of water for 10 minutes'),
                q('Nếu khác nhau thì do lớp xi hay do da dày mỏng?', 'If they differ, is it the polish or the leather thickness?')],
              [q('6 miếng da y nhau: 3 có xi, 3 không; nhỏ 2 ml nước, chờ 10 phút, lau giọt rồi cân tăng mấy gam', '6 matching pieces: 3 polished, 3 plain; add 2 ml water, wait 10 minutes, blot, weigh the gain'),
                q('Cùng kiểu da, lặp 3 miếng mỗi nhóm, cùng 2 ml nước trong 10 phút rồi cân phần nặng thêm đo chính xác lượng nước thấm.', 'Identical leather, 3 repeats per group, 2 ml water for 10 minutes, and weighing mass gained measures soaking fairly.'), true]
            ],
            q('Dùng 6 miếng da cùng kiểu (3 miếng đánh xi, 3 miếng không), nhỏ cùng 2 ml nước, chờ 10 phút, lau sạch giọt đọng trên mặt rồi cân xem mỗi miếng nặng thêm bao nhiêu gam giúp so công bằng.',
              'Using 6 identical leather pieces (3 polished, 3 plain), adding 2 ml water for 10 minutes, blotting surface drops, and weighing the mass gained gives a fair measurement.'),
            {
              svg: figA2,
              alt: q('Hai ô so sánh miếng da nâu có lớp sáp vàng bên trái và miếng da trần bên phải, phía trên đều có giọt nước xanh, kèm câu hỏi so sao cho công bằng.',
                'Two panels comparing yellow-waxed brown leather on the left and plain leather on the right, each under a blue water drop, asking how to compare fairly.')
            }),
          {
            id: 'c8xd-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ mở hộp xi đen, quệt một ngón tay rồi định bôi lên mặt giả làm mèo. Con nói gì và làm gì?',
              'Your younger sibling opens a tin of black shoe polish, dips a finger in, and starts to smear it on their face to pretend to be a cat. What do you say and do?'),
            figure: {
              svg: figA3,
              alt: q('Hình xám trung tính vẽ hộp xi mở nắp nằm trên bàn, kèm câu hỏi con nói gì và làm gì khi em nhỏ định nghịch.',
                'Neutral grey diagram of an open polish tin on a table, asking what you say and do when a young child reaches for it.')
            },
            points: [
              q('Cản em ngay, nói xi không phải màu vẽ mặt vì trong đó có dung môi.', 'Stop them at once; explain polish is not face paint and contains solvent.'),
              q('Lấy hộp xi đậy kín nắp, mở cửa thoáng, dắt em rửa tay bằng xà bông.', 'Close the tin lid, open a window, and wash their hands with soap.'),
              q('Kêu người lớn cất lên cao; lỡ nuốt hay khó thở: đừng làm ói, gọi 115 hoặc 113 ngay.', 'Ask an adult to store it; if swallowed or short of breath: no vomiting, call 115 or 113.')
            ],
            model: q('Mình cản em lại liền, nói xi không phải màu vẽ mặt vì trong đó có dung môi. Mình đậy nắp hộp, mở cửa cho thoáng, dắt em rửa tay bằng xà bông rồi nhờ người lớn cất lên cao. Lỡ em nuốt hay khó thở thì đừng làm ói, gọi 115 hoặc 113 ngay.', 'I stop them and say polish is not face paint because it has solvent. I shut the tin, open the windows, help them wash with soap and ask an adult to store it up high. If swallowed or breathing is hard: no vomiting, call 115 or 113 now.'),
            explain: q('Xi đánh giày chứa dung môi dễ cháy và hại sức khoẻ, không được bôi lên da mặt. Cần cản ngay, đậy kín hộp, mở cửa thoáng, rửa tay xà bông, nhờ người lớn cất xa tầm tay; lỡ nuốt hay khó thở: đừng làm ói, gọi 115 hoặc 113 ngay.',
              'Shoe polish contains flammable, harmful solvents and must never go on skin or faces. Stop the child, shut the lid, ventilate, wash hands with soap, and have an adult store it out of reach; if swallowed or breathing is hard, do not induce vomiting and call 115 or 113.')
          }
        ],
        mission: q('Thử ở nhà (không đụng xi đánh giày, không đốt đèn cầy): cắt 3 miếng bìa cứng bằng nhau. Miếng 1 để trần. Miếng 2 và 3 lấy cây đèn cầy trắng chà đều kín mặt; riêng miếng 3 lấy khăn khô chà thêm 50 lượt. Nghiêng cả ba dưới đèn, chấm độ bóng 0 tới 3. Nhỏ mỗi miếng 3 giọt nước, chờ 2 phút coi miếng nào thấm. Kẻ bảng. Viết 2 câu: miếng nào bóng nhất, và khăn khô đã làm gì mặt sáp.',
          'Home activity (no shoe polish, never light the candle): cut 3 equal cardboard pieces. Leave piece 1 plain. Rub white candle wax evenly over pieces 2 and 3; buff piece 3 with a dry cloth for 50 strokes. Tilt all three under a lamp and rate shine 0 to 3. Put 3 water drops on each for 2 minutes to check soaking. Make a table and write 2 sentences: which shines most, and what the dry cloth did to the wax.')
      },
      review: {
        cards: [
          {
            id: 'c8xd-r1',
            front: q('Xi đánh giày dạng sáp gồm những thành phần chính nào và vai trò của dung môi là gì?', 'What are the main parts of wax shoe polish, and what does the solvent do?'),
            back: q('Gồm sáp (20–40%), chất màu (2–3%) hoà tan trong dung môi kiểu dầu (tới chừng 70%) giúp xi mềm và quệt thành lớp mỏng.', 'Wax (20–40%) and dye (2–3%) dissolved in an oil-like solvent (up to about 70%) so it spreads in a thin coat.')
          },
          {
            id: 'c8xd-r2',
            front: q('Vì sao vừa trét xi lên thì giày mờ, còn chờ khô rồi chà mới sáng bóng?', 'Why does polish look dull right after spreading, then shine after drying and buffing?'),
            back: q('Dung môi bay đi để lại mặt sáp còn gợn làm ánh sáng dội lung tung; chà vuốt phẳng mặt sáp giúp ánh sáng dội đều.', 'Evaporating solvent leaves a bumpy wax coat that scatters light; buffing smooths it flat so light reflects evenly.')
          },
          {
            id: 'c8xd-r3',
            front: q('Đánh xi rồi chà bóng là biến đổi vật lí hay biến đổi hoá học? Vì sao?', 'Is polishing and buffing a physical or chemical change? Why?'),
            back: q('Biến đổi vật lí vì chỉ tách dung môi khỏi dung dịch và vuốt phẳng mặt sáp; sáp vẫn là sáp, không có chất mới.', 'Physical change: it only separates solvent from the solution and smooths the wax; no new substance forms.')
          },
          {
            id: 'c8xd-r4',
            front: q('Sáp không tan trong nước có nghĩa là sáp không tan trong bất kì dung môi nào không?', 'Since wax does not dissolve in water, does it fail to dissolve in any solvent?'),
            back: q('Không: sáp không tan trong nước nhưng tan được trong các dung môi kiểu dầu.', 'No: wax does not dissolve in water, yet it dissolves in oil-like solvents.')
          },
          {
            id: 'c8xd-r5',
            front: q('Cần nhớ quy tắc an toàn nào khi nhà có hộp xi đánh giày?', 'What safety rule should you remember when shoe polish is at home?'),
            back: q('Xi đánh giày dễ cháy: để xa lửa, mở cửa cho thoáng. Lỡ nuốt hay khó thở: đừng làm ói, kêu người lớn, gọi 115 hoặc 113 ngay.', 'Shoe polish is flammable: keep away from fire, open windows. If swallowed or breathing is hard: do not induce vomiting, tell an adult, call 115 or 113.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
