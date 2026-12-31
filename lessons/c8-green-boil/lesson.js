/* Lesson: c8-green-boil — Luộc rau: đậy nắp cho mau chín, sao rau lại ngả màu ô liu? /
 * Boiling greens: why does a closed lid turn them olive?
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Đại học Illinois Extension,
 *   https://extension.illinois.edu/sites/default/files/the_whys_and_hows_of_cooking_vegetables.pdf [trích]:
 *   acid và đun lâu làm diệp lục thành chất màu ô liu; base làm xanh hơn nhưng làm rau mềm nhũn;
 *   rau xanh nên luộc mở nắp, nhanh.
 * - J-STAGE 1992 (Yoshida, Ueda),
 *   https://www.jstage.jst.go.jp/article/oojc/29/0/29_KJ00000733535/_article/-char/ja/ [trích]:
 *   rau chân vịt; acid acetic 1% sau 5 phút đổi 98%; baking soda 0,3% pH 8,4 sau 5 phút 0%, sau 10 phút 26%.
 * - Đại học Hoá học (Trung Quốc) 2020,
 *   https://www.dxhx.pku.edu.cn/EN/10.3866/PKU.DXHX202007006 [trích]:
 *   thí nghiệm ở bếp nhà: mở nắp nồi giữ màu xanh tốt hơn.
 * - International Journal of Food Science and Technology 2006,
 *   https://academic.oup.com/ijfst/article/41/3/281/7863977 [trích]:
 *   đổi màu do magnesium trong diệp lục bị hydrogen thay; mức đổi khác nhau tuỳ loại rau và cách nấu.
 * - Oklahoma 1935, https://hdl.handle.net/20.500.14446/342745 [trích]:
 *   mở nắp cho acid bay ra; hấp kín giữ acid lại nên rau ngả nâu; không nên thêm soda.
 * - Chef Todd Mohr, https://www.youtube.com/watch?v=3gYbRnaTlrA [xem]:
 *   ba nồi có baking soda, nước thường, giấm; cần tây trong giấm ngả màu ô liu, trong baking soda xanh tươi;
 *   cà rốt trong baking soda bị nhớt.
 *
 * Lưu ý số liệu và phạm vi: hơi đọng dưới vung rơi lại nồi và nhiều nước làm acid loãng hơn là kiến thức chung.
 * Bài mở rộng của phần Acid và Tốc độ phản ứng (KHTN 8). Không dùng các thuật ngữ ngoài lớp 8; không nói
 * rau nào bổ hay hại. Mọi tình huống, bảng và số liệu trong câu hỏi (canh cà chua, bữa 30 người, bạn Vy,
 * chén nước ít 3 phút, 240 mg diệp lục mất 25% mỗi 5 phút, bảng bốn cách luộc A/B/C/D, hai đĩa rau trải mỏng
 * hay dồn đống 15 phút, phép thử công bằng) cùng các ca trò 1 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    LEAF = '#22c55e', OLIVE = '#6b7738', OLIVE_DARK = '#4d5724',
    LINE = '#334155', SURF = '#0284c7', MIST = '#e0f2fe', WATER = '#bae6fd',
    SLATE = '#64748b', AMBER = '#d97706', ORANGE = '#ea580c', POT = '#cbd5e1';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mg|g|kg|%|°C|cm|phút|ngày|năm|câu|người|điểm|nắm)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mg|g|kg|%|°C|cm|minutes?|min|days?|years?|cases?|sentences?|people|points?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, anchor) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || SURF, w || 5); }

  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke) {
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.6"' : '') + '/>';
  }
  function ellipse(cx, cy, rx, ry, fill, stroke, sw) {
    return '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(rx) + '" ry="' + r1(ry) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + '/>';
  }
  function pot(cx, baseY, w, h, opts) {
    opts = opts || {};
    var lx = cx - w / 2, ty = baseY - h;
    var leafCol = opts.leaf || LEAF;
    var s = rect(lx, ty, w, h, POT, LINE, 2, 8) +
      rect(lx + 4, ty + 14, w - 8, h - 18, opts.water || WATER, null, 0, 5) +
      ellipse(cx - w * 0.16, baseY - 18, w * 0.24, 10, leafCol, LINE, 1.2) +
      ellipse(cx + w * 0.16, baseY - 14, w * 0.24, 10, leafCol, LINE, 1.2);
    if (opts.flame) {
      s += ellipse(cx, baseY + 8, w * 0.28, 5, '#fb923c', ORANGE, 1.2);
    }
    if (opts.lid === 'closed') {
      s += rect(lx - 4, ty - 9, w + 8, 9, SLATE, LINE, 1.6, 4) +
        rect(cx - 12, ty - 16, 24, 7, LINE, null, 0, 3);
      if (opts.drops) {
        s += dot(cx - 16, ty + 6, 3, SURF) + dot(cx, ty + 10, 3, SURF) + dot(cx + 16, ty + 6, 3, SURF);
      }
    } else if (opts.lid === 'open') {
      s += path('M' + r1(cx - 18) + ',' + r1(ty - 4) + ' Q' + r1(cx - 24) + ',' + r1(ty - 20) + ' ' + r1(cx - 16) + ',' + r1(ty - 34), SLATE, 2.2) +
        path('M' + r1(cx + 18) + ',' + r1(ty - 4) + ' Q' + r1(cx + 12) + ',' + r1(ty - 20) + ' ' + r1(cx + 20) + ',' + r1(ty - 34), SLATE, 2.2);
    }
    return s;
  }
  function plate(cx, cy, rx, ry, leafCol, mound) {
    var s = ellipse(cx, cy, rx, ry, '#ffffff', SLATE, 2);
    if (mound) {
      s += ellipse(cx, cy - 10, rx * 0.56, ry * 0.72, leafCol, LINE, 1.2) +
        ellipse(cx, cy - 18, rx * 0.36, ry * 0.5, OLIVE_DARK, LINE, 1);
    } else {
      s += ellipse(cx - 10, cy - 2, rx * 0.44, ry * 0.42, leafCol, LINE, 1) +
        ellipse(cx + 12, cy + 1, rx * 0.42, ry * 0.4, leafCol, LINE, 1);
    }
    return s;
  }

  /* ---------- Hook figure: open pot (bright green) vs closed pot (olive with drops) -> ? ---------- */
  var figHook = card(
    pot(94, 146, 114, 72, { lid: 'open', leaf: LEAF, flame: true }) +
    path('M200,18 V164', '#cbd5e1', 2) +
    pot(306, 146, 114, 72, { lid: 'closed', leaf: OLIVE, drops: true, flame: true }) +
    lab(100, 196, 'mở nắp: xanh', 'open: green', GREEN) +
    lab(300, 196, 'đậy kín?', 'lid on?', OLIVE_DARK),
    240
  );

  /* ---------- Learning chain 1 (BEFORE c1) ---------- */
  var figRing = card(
    '<circle cx="100" cy="94" r="42" fill="#dcfce7" stroke="#16a34a" stroke-width="6"/>' +
    dot(100, 94, 13, SURF, BLUE) +
    path('M200,20 V166', '#cbd5e1', 2) +
    pot(300, 148, 106, 70, { lid: 'open', leaf: LEAF, flame: true }) +
    lab(100, 196, 'vòng có Mg', 'ring with Mg', GREEN) +
    lab(300, 196, 'xanh từ lá', 'leaf green', BLUE),
    240
  );

  var figCellBreak = card(
    rect(46, 48, 104, 88, '#dcfce7', GREEN, 2.5, 12) +
    dot(82, 82, 8, LEAF) + dot(114, 102, 8, LEAF) +
    go(164, 92, 224, 92, ORANGE, 5) +
    rect(240, 48, 112, 88, MIST, SURF, 2.2, 12, ' stroke-dasharray="8 5"') +
    dot(276, 80, 6, ORANGE) + dot(312, 98, 6, ORANGE) + dot(296, 118, 6, ORANGE) +
    lab(100, 196, 'tế bào vỡ', 'cells break', ORANGE) +
    lab(300, 196, 'acid ra nước', 'acid enters', RED),
    240
  );

  var figLoseMg = card(
    '<circle cx="94" cy="94" r="38" fill="#dcfce7" stroke="#16a34a" stroke-width="6"/>' +
    dot(94, 94, 12, SURF, BLUE) +
    go(152, 94, 240, 94, ORANGE, 5) +
    lab(196, 56, 'gặp acid', '+ acid', ORANGE) +
    '<circle cx="306" cy="94" r="38" fill="#e5e7cf" stroke="#6b7738" stroke-width="6"/>' +
    '<circle cx="306" cy="94" r="12" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3 3"/>' +
    lab(100, 196, 'còn Mg: xanh', 'with Mg', GREEN) +
    lab(300, 196, 'mất Mg: ô liu', 'no Mg: olive', OLIVE_DARK),
    240
  );

  var figChemChange = card(
    plate(100, 104, 62, 28, OLIVE, false) +
    go(172, 104, 224, 104, SURF, 5) +
    plate(300, 104, 62, 28, OLIVE, false) +
    lab(100, 196, 'đã ngả ô liu', 'turned olive', OLIVE_DARK) +
    lab(300, 196, 'nguội vẫn thế', 'stays olive', BLUE),
    240
  );

  /* ---------- Learning chain 2 (BEFORE c2) ---------- */
  var figLid = card(
    pot(100, 148, 110, 72, { lid: 'open', leaf: LEAF, flame: true }) +
    path('M200,20 V166', '#cbd5e1', 2) +
    pot(300, 148, 110, 72, { lid: 'closed', leaf: OLIVE, drops: true, flame: true }) +
    lab(100, 196, 'hơi bay ra', 'steam exits', GREEN) +
    lab(300, 196, 'giọt rơi lại', 'drops return', RED),
    240
  );

  var figThreeFactors = card(
    rect(20, 42, 106, 98, '#fff7ed', ORANGE, 2, 10) +
    dot(60, 82, 9, ORANGE) + dot(86, 78, 9, ORANGE) + dot(73, 106, 9, ORANGE) +
    rect(147, 42, 106, 98, '#fef2f2', RED, 2, 10) +
    ellipse(200, 96, 22, 12, '#fb923c', RED, 1.8) +
    rect(274, 42, 106, 98, '#f1f5f9', SLATE, 2, 10) +
    dot(327, 90, 22, '#ffffff', LINE) +
    path('M327,90 V76 M327,90 L338,94', RED, 2.5, ' stroke-linecap="round"') +
    lab(72, 196, 'acid đặc', 'more acid', ORANGE) +
    lab(200, 196, 'nóng hơn', 'hotter', RED) +
    lab(327, 196, 'lâu hơn', 'longer', INK),
    240
  );

  var figWaterCool = card(
    pot(100, 148, 116, 78, { lid: 'open', leaf: LEAF }) +
    path('M200,20 V166', '#cbd5e1', 2) +
    rect(236, 68, 128, 80, MIST, SURF, 2.2, 10) +
    rect(254, 80, 18, 18, '#ffffff', SURF, 1.6, 3) +
    rect(328, 82, 18, 18, '#ffffff', SURF, 1.6, 3) +
    ellipse(300, 122, 38, 12, LEAF, GREEN, 1.2) +
    lab(100, 196, 'nhiều nước', 'more water', BLUE) +
    lab(300, 196, 'làm nguội', 'cool fast', SURF),
    240
  );

  /* ---------- Learning chain 3 (AFTER c2): baking soda & measured spinach data ---------- */
  var figSoda = card(
    pot(100, 148, 108, 72, { lid: 'open', leaf: LEAF }) +
    path('M200,20 V166', '#cbd5e1', 2) +
    plate(300, 116, 62, 26, '#16a34a', false) +
    path('M272,110 Q300,124 328,110', '#14532d', 3) +
    lab(100, 196, 'thêm soda', 'add soda', BLUE) +
    lab(300, 196, 'xanh mà nhũn', 'green, mushy', ORANGE),
    240
  );

  var figSpinachData = card(
    lab(200, 28, 'Rau chân vịt (đo thật)', 'Spinach (measured)', BLUE) +
    rect(18, 58, 130, 24, '#e2e8f0', null, 0, 5) +
    rect(18, 58, 127, 24, OLIVE, null, 0, 5) +
    lab(272, 76, 'acid 1%: 98%', '1% acid: 98%', OLIVE_DARK) +
    rect(18, 104, 130, 24, '#e2e8f0', null, 0, 5) +
    lab(272, 122, 'soda sớm: 0%', 'soda early: 0%', GREEN) +
    rect(18, 150, 130, 24, '#e2e8f0', null, 0, 5) +
    rect(18, 150, 34, 24, '#84cc16', null, 0, 5) +
    lab(272, 168, 'soda lâu: 26%', 'soda later: 26%', BLUE),
    210
  );

  var figFirstSec = card(
    pot(100, 148, 106, 72, { lid: 'open', leaf: LEAF, flame: true }) +
    dot(88, 92, 4, '#ffffff', SLATE) + dot(114, 86, 4, '#ffffff', SLATE) +
    path('M200,20 V166', '#cbd5e1', 2) +
    pot(300, 148, 106, 72, { lid: 'closed', leaf: LEAF, flame: true }) +
    lab(100, 196, 'khí thoát ra', 'air escapes', GREEN) +
    lab(300, 196, 'nhanh: ít đổi', 'quick: little', BLUE),
    240
  );

  /* ---------- Summary diagram ---------- */
  var figSummary = card(
    '<circle cx="72" cy="68" r="28" fill="#dcfce7" stroke="#16a34a" stroke-width="5"/>' +
    dot(72, 68, 9, SURF, BLUE) +
    go(110, 68, 146, 68, ORANGE, 4) +
    '<circle cx="186" cy="68" r="28" fill="#e5e7cf" stroke="#6b7738" stroke-width="5"/>' +
    path('M230,24 V116', '#cbd5e1', 2) +
    pot(318, 110, 96, 60, { lid: 'open', leaf: LEAF }) +
    path('M20,136 H380', '#cbd5e1', 2) +
    path('M200,144 V264', '#cbd5e1', 2) +
    lab(100, 174, 'acid lấy Mg', 'acid takes Mg', OLIVE_DARK) +
    lab(300, 174, 'mở nắp, loãng', 'lid off, dilute', GREEN) +
    lab(100, 232, 'vớt sớm, mát', 'lift, cool', BLUE) +
    lab(300, 232, 'tránh soda', 'skip soda', ORANGE),
    274
  );

  /* ---------- Question figures (neutral frames, NO answers leaked, all have ? except p5) ---------- */
  var figC1 = card(
    rect(16, 26, 112, 132, '#ffffff', SLATE, 2.2, 10) +
    pot(72, 142, 82, 58, { lid: 'open', leaf: LEAF }) +
    dot(58, 122, 7, RED) + dot(86, 118, 7, RED) +
    rect(144, 26, 112, 132, '#ffffff', SLATE, 2.2, 10) +
    pot(200, 142, 82, 58, { lid: 'open', leaf: LEAF }) +
    rect(272, 26, 112, 132, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(328, 104, '?', RED, 36) +
    lab(200, 198, 'nấu cà chua: sao xỉn nhanh?', 'with tomatoes: why faster?', BLUE),
    244
  );

  var figC2 = card(
    rect(22, 30, 156, 126, '#ffffff', SLATE, 2.2, 10) +
    ellipse(74, 124, 34, 22, LEAF, LINE, 1.6) +
    pot(136, 142, 64, 52, { lid: 'open', leaf: LEAF }) +
    go(190, 94, 234, 94, AMBER, 5) +
    rect(246, 30, 132, 126, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(312, 104, '?', RED, 36) +
    lab(200, 198, '30 người, 1 nồi: luộc sao?', '30 people, 1 pot: how?', BLUE),
    244
  );

  var figP1 = card(
    rect(14, 26, 112, 132, '#ffffff', SLATE, 2.2, 10) +
    plate(70, 98, 40, 18, OLIVE, false) +
    rect(144, 26, 112, 132, '#ffffff', SLATE, 2.2, 10) +
    rect(176, 74, 48, 36, '#fef3c7', AMBER, 1.8, 6) +
    rect(274, 26, 112, 132, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 104, '?', RED, 36) +
    lab(200, 198, 'cái nào là biến đổi hoá học?', 'which is chemical change?', BLUE),
    244
  );

  var figP2 = card(
    rect(22, 30, 156, 126, '#e0f2fe', SLATE, 2.2, 10) +
    rect(46, 86, 108, 54, '#ffffff', LINE, 2, 6) +
    ellipse(84, 114, 26, 14, LEAF, LINE, 1.4) +
    ellipse(118, 118, 24, 12, LEAF, LINE, 1.4) +
    path('M100,40 L100,76 M84,49 L116,67 M116,49 L84,67', '#0284c7', 3.5) +
    go(190, 94, 234, 94, RED, 5) +
    rect(246, 30, 132, 126, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(312, 104, '?', RED, 36) +
    lab(200, 198, 'bạn Vy nhầm ở đâu?', 'where is Vy wrong?', RED),
    244
  );

  var figP3 = card(
    rect(22, 30, 156, 126, '#ffffff', SLATE, 2.2, 10) +
    pot(62, 142, 62, 54, { lid: 'open', leaf: LEAF }) +
    pot(138, 142, 62, 54, { lid: 'open', leaf: LEAF }) +
    same(62, 56, '1', INK, 24) + same(138, 56, '5', INK, 24) +
    go(190, 94, 234, 94, RED, 5) +
    rect(246, 30, 132, 126, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(312, 104, '?', RED, 36) +
    lab(200, 198, 'mẻ 1, mẻ 5: màu ra sao?', 'batch 1, batch 5: colour?', ORANGE),
    244
  );

  var figP4 = card(
    rect(14, 24, 82, 118, '#f8fafc', SLATE, 2, 12) +
    pot(55, 124, 62, 54, { lid: 'closed', leaf: LEAF }) +
    rect(106, 14, 280, 62, MIST, SURF, 2, 10) +
    lab(246, 40, '240 mg · −25%/5ph', '240 mg · −25%/5m', BLUE) +
    rect(106, 84, 280, 62, '#f1f5f9', SLATE, 2, 10) +
    lab(246, 110, 'Sau 10 phút', 'After 10 min', INK) +
    lab(200, 190, 'Còn lại ? mg diệp lục', 'Left ? mg chlorophyll', RED),
    232
  );

  var figP5 = card(
    rect(17, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(44, 108, '1', BLUE, 26) +
    go(74, 99, 92, 99, LINE, 4) +
    rect(95, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(122, 108, '2', BLUE, 26) +
    go(152, 99, 170, 99, LINE, 4) +
    rect(173, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(200, 108, '3', BLUE, 26) +
    go(230, 99, 248, 99, LINE, 4) +
    rect(251, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(278, 108, '4', BLUE, 26) +
    go(308, 99, 326, 99, LINE, 4) +
    rect(329, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(356, 108, '5', BLUE, 26),
    190
  );

  var figP6 = card(
    lab(200, 26, 'Bốn cách luộc (giả sử)', 'Four ways (assumed)', BLUE) +

    rect(4, 62, 74, 50, MIST, SLATE, 2, 6) + lab(41, 82, 'Cách', 'Way', INK) +
    rect(82, 62, 156, 50, MIST, SLATE, 2, 6) + lab(160, 82, 'Diệp lục', 'Chloro.', INK) +
    rect(242, 62, 154, 50, MIST, SLATE, 2, 6) + lab(319, 82, 'Độ giòn', 'Crispness', INK) +

    rect(4, 118, 74, 48, '#ffffff', SLATE, 2, 6, ' class="way-row"') + same(41, 149, 'A', INK, 22) +
    rect(82, 118, 156, 48, '#ffffff', SLATE, 2, 6) + same(160, 149, '91%', INK, 22) +
    rect(242, 118, 154, 48, '#ffffff', SLATE, 2, 6) + same(319, 149, '2', INK, 22) +

    rect(4, 172, 74, 48, '#ffffff', SLATE, 2, 6, ' class="way-row"') + same(41, 203, 'B', INK, 22) +
    rect(82, 172, 156, 48, '#ffffff', SLATE, 2, 6) + same(160, 203, '84%', INK, 22) +
    rect(242, 172, 154, 48, '#ffffff', SLATE, 2, 6) + same(319, 203, '8', INK, 22) +

    rect(4, 226, 74, 48, '#ffffff', SLATE, 2, 6, ' class="way-row"') + same(41, 257, 'C', INK, 22) +
    rect(82, 226, 156, 48, '#ffffff', SLATE, 2, 6) + same(160, 257, '38%', INK, 22) +
    rect(242, 226, 154, 48, '#ffffff', SLATE, 2, 6) + same(319, 257, '7', INK, 22) +

    rect(4, 280, 74, 48, '#ffffff', SLATE, 2, 6, ' class="way-row"') + same(41, 311, 'D', INK, 22) +
    rect(82, 280, 156, 48, '#ffffff', SLATE, 2, 6) + same(160, 311, '26%', INK, 22) +
    rect(242, 280, 154, 48, '#ffffff', SLATE, 2, 6) + same(319, 311, '3', INK, 22) +

    lab(200, 360, 'Cách nào đạt cả hai?', 'Which fits both?', RED),
    400
  );

  var figA1 = card(
    rect(14, 26, 112, 132, '#ffffff', SLATE, 2.2, 10) +
    plate(70, 108, 44, 18, LEAF, false) +
    rect(144, 26, 112, 132, '#ffffff', SLATE, 2.2, 10) +
    plate(200, 116, 44, 18, OLIVE, true) +
    rect(274, 26, 112, 132, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 104, '?', RED, 36) +
    lab(200, 198, 'đống cao: sao ruột ô liu?', 'tall pile: why olive inside?', BLUE),
    244
  );

  var figA2 = card(
    rect(22, 30, 156, 126, '#ffffff', SLATE, 2.2, 10) +
    pot(64, 140, 56, 48, { lid: 'open', leaf: LEAF }) +
    pot(134, 140, 56, 48, { lid: 'closed', leaf: LEAF }) +
    go(190, 94, 234, 94, AMBER, 5) +
    rect(246, 30, 132, 126, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(312, 104, '?', RED, 36) +
    lab(200, 198, 'thử nắp công bằng?', 'run a fair test?', AMBER),
    244
  );

  /* Neutral figure for a3: restaurant plate, home plate, and neutral ? (NO answer shown!) */
  var figA3 = card(
    rect(14, 30, 112, 126, '#ffffff', SLATE, 2.2, 10) +
    plate(70, 104, 42, 18, LEAF, false) +
    rect(144, 30, 112, 126, '#ffffff', SLATE, 2.2, 10) +
    plate(200, 104, 42, 18, OLIVE, false) +
    rect(274, 30, 112, 126, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 104, '?', RED, 36) +
    lab(200, 198, 'sao hai đĩa khác màu?', 'why two colours?', RED),
    244
  );

  var altLoseMg = q('Bên trái là vòng tròn màu xanh có chấm magnesium ở giữa; qua mũi tên gặp acid thành vòng màu ô liu bị mất chấm ở giữa.',
    'On the left, a green ring with a magnesium dot in the centre; across an acid arrow, an olive ring missing its centre dot.');
  var altLid = q('Bên trái là nồi mở nắp rau xanh tươi có hơi bay lên; bên phải là nồi đậy nắp rau ngả ô liu có giọt nước rơi xuống.',
    'On the left, an open pot with bright green vegetables and rising steam; on the right, a covered pot with olive greens and falling drops.');
  var altWaterCool = q('Bên trái là nồi nhiều nước mở nắp rau xanh; bên phải là thau nước đá làm nguội nhanh giúp giữ màu xanh.',
    'On the left, a large open pot with plenty of water; on the right, an ice-water bath cooling greens quickly.');
  var altSoda = q('Bên trái là nồi mở nắp thêm baking soda; bên phải là đĩa rau xanh rực nhưng bị mềm nhũn.',
    'On the left, an open pot with baking soda added; on the right, a plate of bright green yet mushy greens.');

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
    id: 'c8-green-boil',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng hoá học lớp 8. Vì sao nồi rau luộc đậy kín nắp lại dễ ngả màu ô liu?',
      'Grade 8 chemistry extension. Why does a closed pot lid turn boiled greens olive?'),
    terms: [
      q('diệp lục', 'chlorophyll'),
      q('acid', 'acid'),
      q('base', 'base'),
      q('phản ứng hoá học', 'chemical reaction'),
      q('tốc độ phản ứng', 'reaction rate')
    ],
    videos: [
      { kind: 'video', lang: 'en', source: 'Chef Todd Mohr', verified: '2026-12-31', title: q('Ba nồi rau: có soda, nước thường, có giấm (tiếng Anh)', 'Color, texture and nutrients in vegetables'), url: 'https://www.youtube.com/watch?v=3gYbRnaTlrA' },
      { kind: 'video', lang: 'en', source: 'Food Mechanics', verified: '2026-12-31', title: q('Vì sao bông cải xanh rực lên rồi ngả ô liu? (tiếng Anh)', 'Why broccoli turns bright green, then olive'), url: 'https://www.youtube.com/watch?v=nwsh_DlHdac' },
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-31', title: q('Nồng độ và nhiệt độ làm phản ứng nhanh chậm ra sao', 'How concentration and temperature change reaction rate (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=kWnZU-MY6h0' }
    ],
    steps: {
      hook: {
        scenario: q('Hai nồi rau muống luộc cùng bếp, không bỏ thêm phẩm màu hay thuốc gì. Nồi mở nắp vớt ra xanh tươi, còn nồi đậy kín quên một lúc lại ngả màu ô liu xỉn.',
          'Two pots of water spinach boil on the same stove with nothing added. The open pot stays bright green, while the covered pot left a bit longer turns dull olive.'),
        prompt: q('Con đoán nguyên nhân chính làm nồi rau đậy kín đổi sang màu ô liu là gì?',
          'What do you guess mainly causes the covered pot of greens to turn olive?'),
        figure: { svg: figHook, alt: q('Nồi bên trái mở nắp có rau xanh tươi và hơi bay lên; nồi bên phải đậy kín có giọt nước rơi xuống và rau ngả màu ô liu kèm dấu hỏi.',
          'Left pot with lid off holds bright green vegetables and rising steam; right covered pot has falling drops and olive greens with a question mark.') },
        options: [
          { text: q('Màu xanh của rau đã tan hết ra nước luộc nên cọng rau bị nhạt hẳn đi', 'All the green pigment dissolved out into the water so the stems faded') },
          { text: q('Acid nhẹ từ chính rau bị giữ lại, biến chất xanh thành chất màu ô liu', 'Mild acid from the greens stays trapped and turns green pigment olive') },
          { text: q('Đậy nắp khiến bên trong nồi tối om nên rau không còn giữ được màu xanh', 'The closed lid makes the pot completely dark so leaves lose their green') }
        ],
        answer: 1,
        reveal: q('Chính **acid nhẹ thoát ra từ rau** bị chiếc nắp giữ lại đã phản ứng với chất màu xanh trong lá, biến nó thành một chất khác có màu ô liu. Vậy phản ứng này diễn ra ra sao và làm sao giữ rau xanh giòn?',
          '**Mild acid released from the greens** gets trapped under the lid and reacts with the green pigment in the leaves, turning it into a different olive substance. How does that happen, and how can greens stay crisp and bright?')
      },
      explore: {
        intro: q('Mọi ca ở trò 1 đều là mô hình giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All cases in Game 1 are made-up models. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'c8-green-boil/lab',
        tasks: [
          { id: 'c8rx-t1', auto: true, text: q('Mở Rau đổi màu nhanh hơn hay chậm hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Do greens change colour faster or slower? Get 4 cases right on the first guess.') },
          { id: 'c8rx-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'c8rx-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm rau ngả ô liu chậm hơn, nhanh hơn hay gần như vẫn thế?', 'Answer for yourself, then tick: in Game 1, which changes turned greens olive slower, faster, or nearly unchanged?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Trong nồi nước sôi, màu xanh của lá đổi sang ô liu ra sao?', 'Inside the boiling pot, how does leaf green turn olive?'),
            items: [
              { svg: figRing, alt: q('Bên trái là vòng tròn diệp lục màu xanh có một chấm magnesium ở giữa; bên phải là nồi rau xanh trên bếp.', 'On the left, a green chlorophyll ring with one magnesium dot in the centre; on the right, a pot of green vegetables.'),
                text: q('Màu xanh của rau là do diệp lục: có thể hình dung như chiếc vòng có một nguyên tử magnesium ở giữa.', 'Greens get their colour from chlorophyll, pictured as a ring holding a single magnesium atom at its centre.') },
              { svg: figCellBreak, alt: q('Tế bào rau màu xanh bị vỡ qua mũi tên cam giải phóng các hạt acid nhẹ ra nước.', 'A green plant cell breaks across an orange arrow, releasing mild acid particles into the water.'),
                text: q('Khi luộc, tế bào vỡ ra nên các acid nhẹ có sẵn trong rau thoát ra hoà vào nước.', 'Boiling breaks plant cells, releasing mild acids naturally stored inside the greens into the water.') },
              { svg: figLoseMg, alt: altLoseMg,
                text: q('Acid lấy mất magnesium ở giữa vòng, biến diệp lục thành một chất mới có màu ô liu.', 'Acid takes away the central magnesium atom, turning chlorophyll into a new olive-coloured substance.') },
              { svg: figChemChange, alt: q('Đĩa rau đã ngả màu ô liu qua mũi tên làm nguội vẫn giữ nguyên màu ô liu.', 'A plate of olive greens remains olive across a cooling arrow.'),
                text: q('Vớt rau ra để nguội, lá vẫn giữ màu ô liu, không xanh lại.', 'Lift the greens out to cool and they stay olive; the green does not return.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8rx-c1', 'explain',
              q('Giả sử canh rau nấu với cà chua ngả ô liu nhanh hơn hẳn canh rau cùng loại không cà chua, cùng nồi, cùng lửa, cùng mở nắp. Vì sao?',
                'Suppose greens boiled with tomatoes turn olive much faster than the same greens without tomatoes, in the same open pot on the same flame. Why?'),
              [
                [q('Màu đỏ của cà chua trộn vào lá nên làm rau hoá màu ô liu', 'Red tomato colour mixes with leaves to make them look olive'),
                  q('Màu đỏ nhuộm bên ngoài có lấy mất magnesium trong vòng diệp lục không? Con nhớ lại vị của cà chua xem?', 'Does red dye take magnesium from chlorophyll? Think about how tomatoes taste?')],
                [q('Miếng cà chua nổi trên mặt làm nước sôi chậm nên rau ngâm lâu', 'Floating tomato pieces slow boiling so the greens soak longer'),
                  q('Hai nồi cùng lửa và cùng cách đun. Ngoài màu sắc, cà chua mang thêm chất gì vào nước canh?', 'Both pots share the same flame and boiling. Besides colour, what substance do tomatoes add to the broth?')],
                [q('Cà chua có nhiều acid nên nồng độ acid tăng, làm màu đổi nhanh', 'Tomatoes add acid, raising concentration so colour shifts faster'),
                  q('Cà chua giàu acid nên làm nước canh đậm acid hơn, đẩy nhanh tốc độ đổi màu của diệp lục.', 'Tomatoes add acid to the broth, raising concentration and speeding up chlorophyll colour change.'), true],
                [q('Vỏ cà chua che kín mặt nước như chiếc vung nên hơi không thoát', 'Tomato skins seal the water like a lid so steam cannot escape'),
                  q('Vài miếng cà chua thả nổi có bịt kín miệng nồi như vung được không? Con nghĩ tới tính acid của cà chua nhé?', 'Can floating tomato slices seal a pot like a lid? Think about the acidity of tomatoes?')]
              ],
              q('Cà chua có vị chua vì giàu acid. Nấu cùng cà chua làm nồng độ acid trong nồi tăng cao hơn hẳn so với nồi chỉ có rau, nên diệp lục bị mất magnesium và ngả màu ô liu rất nhanh.',
                'Tomatoes taste sour because they are rich in acid. Cooking greens with tomatoes raises acid concentration far above a plain pot, so chlorophyll loses magnesium and turns olive much faster.'),
              { svg: figC1, alt: q('Ba khung trung tính: nồi canh rau có cà chua, nồi canh rau thường cùng mở nắp và ô dấu hỏi vì sao nồi có cà chua xỉn nhanh hơn.', 'Three neutral frames: open pot of greens with tomatoes, plain open pot of greens, and a question mark box asking why the tomato pot dulls faster.') })
          },
          { type: 'callout', kind: 'myth', text: q('“Rau ngả ô liu do màu xanh tan hết?” Không. Nước luộc hơi xanh, nhưng diệp lục trong lá đã đổi thành chất màu khác.', '“Did green just wash out?” No. Cooking water turns slightly green, yet chlorophyll in the leaf became a new substance.') },
          {
            type: 'chain',
            title: q('Nắp nồi, lượng nước và ba yếu tố làm đổi màu nhanh', 'The pot lid, water volume, and three factors that speed change'),
            items: [
              { svg: figLid, alt: altLid,
                text: q('Acid nhẹ bay theo hơi: mở nắp chúng thoát ra; đậy nắp giọt rơi lại nồi.', 'Mild acid rises in steam: lid off lets it out; lid on drips it back.') },
              { svg: figThreeFactors, alt: q('Ba ô minh hoạ ba yếu tố đẩy nhanh phản ứng: nhiều acid (pH thấp), lửa nóng hơn và đồng hồ chạy lâu hơn.', 'Three cards showing three speed-up factors: more acid (low pH), higher heat, and longer cooking time.'),
                text: q('Phản ứng nhanh hơn khi nồng độ acid cao hơn, nóng hơn và luộc lâu hơn.', 'The reaction runs faster with stronger acid, higher heat and longer time.') },
              { svg: figWaterCool, alt: altWaterCool,
                text: q('Nhiều nước làm acid loãng hơn; vớt sớm rồi nhúng nước lạnh làm phản ứng chậm hẳn.', 'More water dilutes the acid; lifting greens early and cooling in cold water slows the reaction way down.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8rx-c2', 'real-world',
              q('Giả sử nhà nấu cơm cho 30 người, có một rổ rau đầy và chỉ một cái nồi vừa. Làm cách nào để rau vẫn xanh?',
                'Suppose your family cooks for 30 people with one full basket of greens and only one medium pot. How can you keep the greens bright green?'),
              [
                [q('Chia nhiều mẻ, mở nắp, thả khi nước sôi mạnh rồi vớt sớm', 'Split into small batches, lid off, boiling water, lift early'),
                  q('Chia mẻ nhỏ giữ nước nhiều so với rau để acid loãng, mở nắp cho hơi thoát và rút ngắn thời gian luộc.', 'Small batches keep plenty of water per leaf so acid stays dilute, steam escapes, and boiling stays brief.'), true],
                [q('Dồn hết cả rổ vào nồi rồi đậy kín vung cho rau mau chín', 'Pack the whole basket into the pot and shut the lid tight'),
                  q('Dồn đầy rau trong ít nước lại đậy kín vung thì nồng độ acid và thời gian giữ nóng sẽ tăng hay giảm?', 'Packing a full basket into little water under a tight lid — does acidity and heat time rise or drop?')],
                [q('Thả rau vào từ lúc nước còn lạnh rồi đun nóng dần lên', 'Drop the greens into cold water first and heat slowly'),
                  q('Thả từ nước lạnh làm rau nằm trong nước nóng lâu hơn nhiều. Thời gian dài ảnh hưởng thế nào tới màu rau?', 'Starting in cold water keeps greens heating much longer. How does extra time affect the colour?')],
                [q('Luộc chín rồi ngâm nguyên rau trong nồi nước nóng chờ khách', 'Boil them, then leave them soaking in the hot pot for guests'),
                  q('Ngâm rau trong nồi nước nóng có làm phản ứng giữa acid và diệp lục dừng lại không?', 'Does leaving greens in hot cooking water stop the reaction between acid and chlorophyll?')]
              ],
              q('Chia làm nhiều mẻ nhỏ giúp mỗi mẻ luôn có nhiều nước nên acid loãng hơn, thả lúc nước sôi mạnh và mở nắp giúp rau chín nhanh, vớt sớm nên diệp lục ít bị đổi màu.',
                'Cooking in small batches keeps plenty of water per batch so acid stays dilute; dropping into a rolling boil with the lid off cooks the greens quickly so far less chlorophyll changes.'),
              { svg: figC2, alt: q('Rổ rau đầy đặt cạnh một cái nồi vừa, chỉ mũi tên sang ô dấu hỏi xem nấu cho 30 người thế nào để rau vẫn xanh.', 'A full basket of greens beside one medium pot points to a question mark box asking how to boil for 30 people.') })
          },
          {
            type: 'chain',
            title: q('Cho base vào thì sao, và số đo thật ở rau chân vịt', 'What if you add a base, and measured spinach data'),
            items: [
              { svg: figSoda, alt: altSoda,
                text: q('Baking soda (base) trung hoà acid giúp rau xanh rực, nhưng làm rau nhũn nhớt.', 'Baking soda (a base) neutralises acid for bright green, yet turns greens mushy.') },
              { svg: figSpinachData, alt: q('Biểu đồ số đo thật ở rau chân vịt: acid acetic 1% đổi 98%; baking soda 0,3% năm phút 0%, mười phút 26%.', 'Bar chart of measured spinach data: 1% acetic acid changed 98%; 0.3% baking soda changed 0% in five min and 26% in ten min.'),
                text: q('Rau chân vịt trong acid 1% đổi 98%; trong soda 0,3% (pH 8,4): năm phút 0%, mười phút 26%.', 'Spinach in 1% acid changed 98%; in 0.3% soda (pH 8.4): 0% at five min, 26% at ten.') },
              { svg: figFirstSec, alt: q('Bên trái là nồi vừa thả rau có bọt khí nhỏ thoát ra làm lá trông xanh tươi hơn; bên phải là nồi luộc nhanh ít đổi màu.', 'On the left, newly dropped greens release tiny air bubbles and look brighter; on the right, quick boiling causes little change.'),
                text: q('Vài giây đầu rau xanh hơn vì khí thoát ra; luộc rất nhanh thì đậy nắp cũng ít đổi màu.', 'Greens look brighter at first as air escapes; very quick boiling changes colour little even covered.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Số đo rau chân vịt là của Yoshida & Ueda (1992), trong một thí nghiệm. Loại rau khác có thể ra số khác.', 'The spinach figures come from one experiment by Yoshida & Ueda (1992). Other greens may give other numbers.') },
          { type: 'callout', kind: 'myth', text: q('“Rau ô liu chắc do có thuốc?” Không. Rau sạch luộc lâu đậy kín vẫn tự ngả ô liu.', '“Must olive greens mean added chemicals?” No. Clean greens boiled long under a lid turn olive.') },
          { type: 'callout', kind: 'model', text: q('Độ đổi màu tuỳ loại rau và cách nấu. Mọi tình huống, bảng số ở câu hỏi và trò 1 là giả sử.', 'Colour change varies by vegetable and method. All exercise stories, tables and Game 1 cases are assumed.') },
          { type: 'callout', kind: 'warning', text: q('Nước sôi và hơi nước gây bỏng. Người lớn luộc và mở vung; con đứng xa bếp, chỉ quan sát.', 'Boiling water and steam scald badly. Let an adult cook and lift the lid while you watch from afar.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ tóm tắt: vòng diệp lục mất Mg thành màu ô liu; nồi mở nắp nhiều nước giữ rau xanh; vớt sớm làm nguội; tránh soda làm nhũn.', 'Summary diagram: chlorophyll ring losing Mg to olive; open pot with plenty of water; lift early and cool; avoid mushy soda.') },
        keyPoints: [
          { svg: figLoseMg, alt: altLoseMg, text: q('Acid lấy mất magnesium của diệp lục, tạo chất màu ô liu.', 'Acid removes magnesium from chlorophyll, forming an olive pigment.') },
          { svg: figLid, alt: altLid, text: q('Mở nắp giúp hơi mang bớt acid nhẹ thoát ra ngoài.', 'An open lid lets steam carry mild plant acid away.') },
          { svg: figWaterCool, alt: altWaterCool, text: q('Nhiều nước, sôi mạnh, vớt sớm và làm nguội giữ màu xanh.', 'Plenty of water, rolling boil, early lift and cooling keep green.') },
          { svg: figSoda, alt: altSoda, text: q('Baking soda giữ xanh nhưng làm rau mềm nhũn nên tránh dùng.', 'Baking soda keeps green yet turns greens mushy, so skip it.') }
        ],
        links: [
          { lesson: 'c8-acids-bases', note: q('Bài Acid và base giúp hiểu vì sao acid làm đổi diệp lục, còn base trung hoà acid và làm đổi pH nước.', 'Acids and bases explains how acid changes chlorophyll while a base neutralises acid and shifts water pH.') },
          { lesson: 'c8-reaction-rate', note: q('Bài Tốc độ phản ứng giải thích vì sao nồng độ acid cao, nhiệt độ cao và thời gian dài đẩy nhanh đổi màu.', 'Reaction rate explains why higher acid concentration, higher heat and longer time speed up colour change.') }
        ]
      },
      practice: {
        questions: [
          mc('c8rx-p1', 'connect',
            q('Nối với bài Phản ứng hoá học. Rau luộc quá lửa ngả ô liu, để nguội vẫn ô liu; mỡ đông tan ra khi hâm nóng, nguội lại đông. Cái nào là biến đổi hoá học?',
              'Link to Chemical reactions. Overboiled greens turn olive and stay olive when cooled; solid fat melts when warmed and solidifies again. Which is a chemical change?'),
            [
              [q('Cả hai đều là biến đổi vật lí vì chỉ dùng nhiệt từ bếp đun', 'Both are physical changes because both only use stove heat'),
                q('Nhiệt có thể làm nóng chảy, nhưng cũng có thể thúc đẩy tạo chất mới. Trường hợp nào đã sinh chất khác ban đầu?', 'Heat can melt fat, yet it can also drive new substances to form. Which case made a different substance?')],
              [q('Mỡ đông tan ra là biến đổi hoá học vì mỡ đổi từ rắn sang lỏng', 'Melting fat is a chemical change because it turns from solid to liquid'),
                q('Đổi từ thể rắn sang thể lỏng có tạo ra chất mới hay vẫn là chất mỡ ban đầu?', 'Does shifting from solid to liquid create a new substance, or is it still the same fat?')],
              [q('Rau ngả ô liu là biến đổi hoá học vì tạo chất mới, còn mỡ thì không', 'Greens turning olive is chemical as a new pigment forms'),
                q('Diệp lục đã biến thành chất màu ô liu mới nên làm nguội không trở lại xanh, còn mỡ chỉ đổi thể.', 'Chlorophyll became a new olive pigment so cooling cannot reverse it, whereas fat only changed state.'), true],
              [q('Cả hai đều là biến đổi hoá học vì trông bên ngoài đều khác hẳn lúc đầu', 'Both are chemical changes because both look different from the start'),
                q('Khác hình dáng hay thể tồn tại có đủ kết luận là có chất mới được tạo thành không?', 'Is looking different in shape or state enough to prove a new substance was formed?')]
            ],
            q('Rau luộc quá lửa ngả màu ô liu là biến đổi hoá học vì acid đã lấy mất magnesium của diệp lục tạo chất màu mới; để nguội không xanh lại. Mỡ đông tan ra chỉ là biến đổi vật lí về thể.',
              'Overboiled greens turning olive is a chemical change because acid removes magnesium from chlorophyll to form a new pigment that stays olive when cooled. Melting fat is only a physical change of state.'),
            { svg: figP1, alt: q('Ba khung trung tính: đĩa rau ô liu nguội vẫn ô liu, miếng mỡ hâm nóng tan chảy và ô dấu hỏi cái nào là biến đổi hoá học.', 'Three neutral frames: olive greens staying olive, solid fat melting when warmed, and a question mark box asking which is a chemical change.') }),
          mc('c8rx-p2', 'find-error',
              q('Bạn Vy nói: “Rau để ngăn đá mấy tuần vẫn xanh, vậy là rau đông lạnh hết sạch acid rồi.” Bạn Vy nhầm ở chỗ nào?', 'Vy says: “Greens stay green for weeks in the freezer, so frozen greens have no acid left.” Where is Vy wrong?'),
            [
              [q('Rau đông lạnh có thêm diệp lục mới nên bù kịp phần bị mất đi', 'Frozen greens make new chlorophyll that replaces whatever is lost'),
                q('Rau đã cắt và đông cứng có còn tạo thêm được chất màu không?', 'Can cut, frozen greens still make new pigment?')],
              [q('Hơi lạnh là một loại base nên đã trung hoà hết acid có trong rau', 'Cold air is a kind of base, so it neutralised all the acid inside'),
                q('Lạnh là nhiệt độ thấp hay là một chất có thể phản ứng với acid?', 'Is cold a low temperature, or a substance that can react with acid?')],
              [q('Ngăn đá tối om nên diệp lục được nghỉ, không phải làm việc nữa', 'The freezer is dark, so the chlorophyll can rest and stops working'),
                q('Đem rau ấy luộc trong một căn bếp tối thì màu có giữ được không?', 'Would the colour last if you boiled those greens in a dark kitchen?')],
              [q('Acid vẫn còn đó, chỉ là lạnh quá nên phản ứng chạy rất chậm', 'The acid is still there; it is so cold that the reaction runs very slowly'),
                q('Nhiệt độ thấp làm phản ứng chậm hẳn, chứ không lấy acid ra khỏi rau.', 'Low temperature slows the reaction right down; it does not take acid out of the greens.'), true]
            ],
            q('Đông lạnh không làm mất acid. Nó làm phản ứng đổi màu chạy rất chậm, nên rau giữ màu lâu. Đem nấu lâu thì rau ấy vẫn ngả ô liu.', 'Freezing does not remove acid. It makes the colour reaction run very slowly, so the green lasts. Cook those greens for long and they still turn olive.'),
            { svg: figP2, alt: q('Hộp rau xanh nằm trong ngăn đá có bông tuyết; mũi tên chỉ sang ô dấu hỏi xem bạn Vy nhầm ở đâu.', 'A box of greens in a freezer with a snowflake; an arrow points to a question mark box asking where Vy is wrong.') }),
          mc('c8rx-p3', 'what-if',
              q('Giả sử quán ăn luộc năm mẻ rau liền trong một nồi nước, không thay nước. Mẻ nào cũng mở nắp, cũng 3 phút. Mẻ thứ năm so với mẻ đầu thế nào?', 'Suppose a food stall boils five batches of greens in the same water, never changing it. Every batch is uncovered for 3 minutes. How does batch five compare with batch one?'),
            [
              [q('Dễ ngả ô liu hơn, vì acid của các mẻ trước dồn lại trong nước', 'More likely to turn olive, because acid from earlier batches builds up'),
                q('Mỗi mẻ thải thêm một ít acid, nên nước càng về sau càng nhiều acid.', 'Each batch adds a little acid, so the water becomes more acidic as you go.'), true],
              [q('Xanh hơn, vì nước đã ngấm sẵn màu xanh của bốn mẻ trước', 'Greener, because the water already holds green from four earlier batches'),
                q('Bốn mẻ trước chỉ để lại màu xanh trong nước, hay còn để lại chất nào nữa?', 'Did the earlier batches leave only green colour in the water, or something else too?')],
              [q('Giống hệt, vì mẻ nào cũng mở nắp và luộc đúng 3 phút', 'Just the same, because every batch is uncovered for exactly 3 minutes'),
                q('Nắp và thời gian giống nhau. Còn nước trong nồi thì có giống lúc đầu không?', 'The lid and time match. Is the water still the same as at the start?')],
              [q('Xanh hơn, vì acid trong nước đã bị bốn mẻ trước dùng hết', 'Greener, because the first four batches used up the acid in the water'),
                q('Rau lấy acid từ nước, hay chính rau làm acid thoát ra nước?', 'Do greens take acid from the water, or release it into the water?')]
            ],
            q('Mỗi mẻ rau để lại một ít acid trong nước. Một phần bay theo hơi, phần còn lại dồn dần. Nồng độ acid tăng thì phản ứng nhanh hơn, nên mẻ sau dễ xỉn; thay nước mới sẽ đỡ.', 'Each batch leaves a little acid in the water. Some leaves with the steam and the rest builds up. More acid means a faster reaction, so later batches dull sooner; fresh water helps.'),
            { svg: figP3, alt: q('Nồi nước luộc mẻ thứ nhất và cũng nồi ấy luộc mẻ thứ năm; bên phải là ô dấu hỏi về màu mẻ thứ năm.', 'A pot boiling batch one and the same pot boiling batch five; on the right is a question mark box about the colour of batch five.') }),
          {
            id: 'c8rx-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử một mẻ rau có 240 mg diệp lục. Cứ luộc 5 phút thì 25% số diệp lục đang có bị đổi. Hỏi luộc 10 phút thì còn bao nhiêu mg?',
              'Suppose a batch of greens has 240 mg of chlorophyll. Every 5 minutes of boiling, 25% of the chlorophyll currently left changes. After 10 minutes, how many mg remain?'),
            figure: { svg: figP4, alt: q('Nồi rau cạnh khung ghi 240 mg, mất 25% mỗi 5 phút và sau 10 phút; bên dưới hỏi còn lại bao nhiêu mg diệp lục.', 'A pot beside boxes showing 240 mg, losing 25% per 5 min, after 10 min; below asks how many mg of chlorophyll remain.') },
            answer: 135, tolerance: 0, unit: q('mg', 'mg'),
            commonErrors: [
              { value: 120, feedback: q('Con vừa trừ liền 50% của số ban đầu. Ở chặng sau, 25% tính trên số ban đầu hay trên số đang còn lại?', 'You subtracted 50% of the start at once. In the second stretch, is 25% taken from the start or from what remained?') },
              { value: 180, feedback: q('Số này mới là lượng còn lại sau chặng 5 phút đầu. Con đã tính tiếp chặng 5 phút thứ hai chưa?', 'That is only what remains after the first 5 minutes. Have you computed the second 5-minute stretch yet?') },
              { value: 105, feedback: q('Số này là tổng phần diệp lục đã bị đổi màu. Đề bài đang hỏi phần đã mất hay phần còn lại?', 'That is the total chlorophyll changed. Does the prompt ask for the part lost or the part remaining?') }
            ],
            wrongFeedback: q('Con thử tính từng chặng riêng lẻ, rồi xem lại đề hỏi phần còn lại hay phần đã mất nhé?', 'Try working one stretch at a time, then check whether the prompt asks for what remains?'),
            hint: q('Sau chặng đầu tiên, số diệp lục còn lại đã nhỏ hơn lúc đầu. Chặng thứ hai phải tính 25% trên số nào?', 'After the first stretch, less chlorophyll remains than at the start. Which number should you take 25% of next?'),
            explain: q('Sau 5 phút đầu, còn lại 75% của 240 mg là 240 · 75% = 180 mg. Sau 5 phút tiếp theo, còn lại 75% của 180 mg là 180 · 75% = 135 mg.',
              'After the first 5 minutes, 75% of 240 mg remains: 240 · 75% = 180 mg. After the next 5 minutes, 75% of 180 mg remains: 180 · 75% = 135 mg.')
          },
          {
            id: 'c8rx-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm chặng xảy ra trong một nồi rau luộc quá lâu theo đúng thứ tự.',
              'Put these five stages in a pot of greens boiled too long in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty boxes numbered 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Nước nóng làm vỡ tế bào rau', 'Hot water breaks the plant cells') },
              { text: q('Acid nhẹ trong tế bào hoà vào nước', 'Mild acids inside the cells dissolve into the water') },
              { text: q('Acid lấy mất magnesium của diệp lục', 'Acid removes magnesium from chlorophyll') },
              { text: q('Chất màu ô liu tăng dần trong lá', 'The olive pigment builds up in the leaves') },
              { text: q('Mắt thấy cả đĩa rau xỉn màu', 'Eyes see the whole plate of greens look dull') }
            ],
            wrongFeedback: q('Con soát từng cặp chặng liền nhau: chặng trước đã mở đường cho chặng ngay sau chưa?', 'Check each neighbouring pair: does the earlier stage make the next one possible?'),
            hint: q('Chuyện gì phải xảy ra với tế bào rau trước khi acid bên trong chạm được vào nước và diệp lục?', 'What must happen to plant cells before their mild acid can enter the water and reach chlorophyll?'),
            explain: q('Nước nóng làm vỡ tế bào trước để acid nhẹ hoà vào nước; acid mới lấy mất magnesium của diệp lục, làm chất màu ô liu tăng dần tới khi mắt nhìn thấy cả đĩa rau xỉn màu.',
              'Hot water breaks cells first so mild acid dissolves into the water; acid then removes magnesium from chlorophyll, building up olive pigment until the whole plate looks dull.')
          },
          mc('c8rx-p6', 'real-world',
            q('Bảng giả sử ghi bốn cách luộc rau với phần diệp lục còn lại và độ giòn chấm từ 0 tới 10. Muốn còn ít nhất 75% diệp lục và độ giòn ít nhất 6 thì chọn cách nào?',
              'This made-up table shows four boiling ways with chlorophyll left and crispness scored from 0 to 10. To keep at least 75% chlorophyll and crispness of at least 6, which way fits?'),
            [
              [q('Cách A vì giữ được tới 91% diệp lục, cao nhất bảng', 'Way A as it keeps 91% chlorophyll, highest in the table'),
                q('Cách A có 91% diệp lục, nhưng độ giòn chỉ 2 điểm có đạt yêu cầu ít nhất 6 không?', 'Way A keeps 91% chlorophyll, yet does a crispness score of 2 meet the minimum of 6?')],
              [q('Cách B vì còn 84% diệp lục và độ giòn đạt 8 điểm', 'Way B as it keeps 84% chlorophyll and scores 8 in crispness'),
                q('Cách B thoả cả hai điều kiện: 84% lớn hơn 75% và độ giòn 8 lớn hơn 6.', 'Way B meets both goals: 84% exceeds 75% and crispness 8 exceeds 6.'), true],
              [q('Cách C vì độ giòn đạt 7 điểm, cao hơn mức 6 yêu cầu', 'Way C as crispness is 7, above the required 6'),
                q('Cách C đủ độ giòn 7 điểm, nhưng phần diệp lục còn 38% có đạt mốc ít nhất 75% không?', 'Way C reaches 7 in crispness, yet does 38% chlorophyll left meet the 75% minimum?')],
              [q('Cách D vì không dùng baking soda nên rau giữ được màu tự nhiên', 'Way D as skipping baking soda keeps the greens natural'),
                q('Con đối chiếu lại hai số của cách D (26% và 3 điểm) với hai mốc 75% và 6 nhé?', 'Compare both numbers for Way D (26% and 3) against the 75% and 6 requirements?')]
            ],
            q('Cách B giữ được 84% diệp lục (đạt mốc ít nhất 75%) và có độ giòn 8 (đạt mốc ít nhất 6). Cách A quá nhũn (2 điểm, kiểu cho baking soda), cách C xỉn màu (38%), còn cách D không đạt cả hai.',
              'Way B keeps 84% chlorophyll (at least 75%) and scores 8 in crispness (at least 6). Way A is too mushy (2, like adding baking soda), Way C is dull (38%), and Way D misses both.'),
            { svg: figP6, alt: q('Bảng giả sử bốn cách luộc rau: A 91% và độ giòn 2; B 84% và độ giòn 8; C 38% và độ giòn 7; D 26% và độ giòn 3; dưới hỏi cách nào đạt cả hai.', 'Assumed table of four boiling ways: A 91% and crispness 2; B 84% and crispness 8; C 38% and crispness 7; D 26% and crispness 3; below asks which fits both.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống thực tế quanh việc bày đĩa rau, thử nghiệm nắp nồi công bằng và trò chuyện với bà. Các tình huống đều là giả sử.',
          'Three real-world situations about serving boiled greens, running a fair lid test, and talking with Grandma. All scenarios are made up.'),
        questions: [
          mc('c8rx-a1', 'real-world',
            q('Giả sử hai đĩa rau vớt ra cùng lúc: đĩa trải mỏng vẫn xanh, đĩa dồn đống cao thì ruột đống ngả ô liu sau 15 phút. Vì sao?',
              'Suppose two plates of greens are lifted together: the spread plate stays green, while the tall pile turns olive inside after 15 minutes. Why?'),
            [
              [q('Rau ở ruột đống bị đè nặng nên toàn bộ màu xanh bị ép chảy xuống đĩa', 'Greens inside get squashed so all green colour squeezes onto the plate'),
                q('Nếu chỉ mất bớt nước thì lá có chuyển hẳn sang chất màu ô liu không? Con xem nhiệt độ trong ruột đống rau nhé?', 'Would losing juice alone turn leaves olive? Think about the temperature inside the pile?')],
              [q('Ruột đống giữ nóng lâu, hơi acid khó thoát nên phản ứng đổi màu chạy tiếp', 'Inside the pile stays hot and traps acidic steam so the reaction keeps running'),
                q('Giữa đống cao nguội chậm và bí hơi mang acid, làm phản ứng biến diệp lục thành chất màu ô liu tiếp diễn.', 'Trapped heat and acidic steam inside the pile let chlorophyll keep turning into olive pigment.'), true],
              [q('Đĩa trải mỏng tiếp xúc nhiều không khí nên oxygen làm rau xanh trở lại', 'The spread plate touches more air so oxygen turns the greens bright again'),
                q('Không khí có đảo ngược được phản ứng đã tạo chất mới hay việc trải mỏng giúp hạ nhiệt nhanh?', 'Can air reverse a chemical change, or does spreading the greens cool them fast?')],
              [q('Rau trong ruột đống thiếu ánh sáng nên không quang hợp tạo thêm diệp lục', 'Greens inside lack light so they cannot photosynthesise new chlorophyll'),
                q('Rau đã luộc chín trên bếp có còn sống để quang hợp nữa không?', 'Are boiled greens still alive to carry out photosynthesis?')]
            ],
            q('Dồn thành đống cao giữ nhiệt rất lâu và làm hơi mang acid nhẹ khó thoát ra ngoài, giống như đậy kín nắp. Vì thế trong 15 phút đó, phản ứng đổi màu vẫn chạy tiếp ở ruột đống.',
              'Piling greens high traps heat and acidic vapour inside, acting much like a closed lid. During those 15 minutes, the colour-changing reaction keeps running in the middle of the pile.'),
            { svg: figA1, alt: q('Ba khung trung tính: đĩa rau trải mỏng xanh tươi, đĩa rau dồn đống cao ruột màu ô liu và ô dấu hỏi vì sao ruột đống đổi màu.', 'Three neutral frames: spread plate of green vegetables, tall pile turning olive inside, and a question mark box asking why.') }),
          mc('c8rx-a2', 'real-world',
            q('Giả sử con muốn kiểm xem nắp nồi có thật làm rau đổi màu không. Con nhờ người lớn thử thế nào cho công bằng?',
              'Suppose you want a fair test of whether a pot lid really changes the colour of greens. How should an adult run it?'),
            [
              [q('Nồi mở nắp luộc 3 phút, nồi đậy nắp luộc 8 phút để thấy màu khác rõ', 'Boil the open pot 3 minutes and the covered pot 8 minutes for a clear gap'),
                q('Nếu đổi cả nắp lẫn thời gian luộc, con có chắc màu khác nhau là do chiếc nắp hay do thời gian không?', 'If both the lid and boiling time change, can you tell which one caused the colour shift?')],
              [q('Nồi mở nắp luộc rau muống, nồi đậy nắp luộc cải ngọt cùng 6 phút', 'Boil water spinach lid off and choy sum lid on for 6 minutes each'),
                q('Hai loại rau khác nhau có độ dày lá và lượng acid giống nhau không?', 'Do two different vegetables have the same leaf thickness and acid content?')],
              [q('Chỉ luộc một nồi đậy nắp rồi đem so màu với mớ rau sống trên bàn', 'Boil just one covered pot and compare its colour with raw greens'),
                q('So rau đã luộc với rau sống thì có tách riêng được tác dụng của chiếc nắp khỏi tác dụng của nước sôi không?', 'Comparing cooked greens to raw ones mixes boiling with the lid. How do you test the lid alone?')],
              [q('Chia cùng mớ rau, giữ y lượng nước, lửa và thời gian; chỉ đổi nắp', 'Split one bunch, keep water, heat and time identical; change lid only'),
                q('Giữ giống hết các điều kiện khác và chỉ thay đổi mở nắp hay đậy nắp giúp kết luận công bằng về chiếc nắp.', 'Keeping every other condition identical and changing only lid off versus lid on gives a fair test.'), true]
            ],
            q('Muốn kiểm tra tác dụng của riêng chiếc nắp nồi, cần giữ giống hệt nhau loại rau, lượng rau, lượng nước, mức lửa và thời gian luộc; chỉ thay đổi duy nhất một điều là mở nắp hay đậy nắp.',
              'To test the lid alone, keep the vegetable type, amount, water volume, stove heat, and boiling time identical; change only lid off versus lid on.'),
            { svg: figA2, alt: q('Nồi mở nắp đặt cạnh nồi đậy nắp cùng cỡ, chỉ mũi tên sang ô dấu hỏi làm sao thử nghiệm công bằng.', 'An open pot beside an equal covered pot points to a question mark box asking how to run a fair test.') }),
          {
            id: 'c8rx-a3', type: 'open', kind: 'explain',
            prompt: q('Bà nói: “Phải bỏ thuốc thì rau quán mới xanh thế, nhà mình luộc sao cứ xỉn.” Con giải thích với bà thế nào?',
              'Grandma says: “Restaurants must add chemicals to keep greens that bright — ours always turn dull at home.” How would you reply?'),
            figure: { svg: figA3, alt: q('Ba khung trung tính: đĩa rau xanh tươi, đĩa rau màu ô liu và ô dấu hỏi vì sao hai đĩa khác màu.', 'Three neutral frames: bright green plate, olive plate, and a question mark box asking why the two plates differ.') },
            points: [
              q('Không khẳng định quán có hay không bỏ thêm chất gì khi chưa kiểm tra.', 'Do not claim whether any restaurant adds anything without checking.'),
              q('Nêu cách luộc giữ màu: nhiều nước sôi mạnh, mở nắp, vớt sớm, làm nguội.', 'Explain colour-saving steps: lots of boiling water, lid off, lift early, cool.'),
              q('Giải thích lí do: giảm nồng độ acid, hơi acid thoát ra, thời gian phản ứng ngắn.', 'Give the reason: dilute acid, escaping acidic steam, short reaction time.')
            ],
            model: q('Bà ơi, con không dám chắc quán có bỏ thêm gì không ạ. Nhưng chỉ cần đổi cách luộc thì rau nhà mình cũng xanh hơn nhiều: đun nhiều nước thật sôi rồi mới thả rau, mở nắp cho hơi acid bay ra, vớt sớm rồi trải mỏng cho nguội nhanh thì màu xanh ít bị đổi sang ô liu hơn.',
              'Grandma, I cannot say for sure what any restaurant adds. Still, cooking method alone makes a big difference: boiling in plenty of water with the lid off lets mild acid escape, and lifting greens early to cool fast keeps them from turning olive.'),
            explain: q('Câu trả lời tốt giữ thái độ khách quan (không đoán bừa quán có hay không bỏ thuốc), rồi giải thích cách luộc nhiều nước, sôi mạnh, mở nắp, vớt sớm và làm nguội nhanh giúp giảm nồng độ acid và thời gian đổi màu.',
              'A strong reply stays fair (not guessing what restaurants add), then explains how plenty of rolling boiling water, an open lid, early lifting, and fast cooling keep acid dilute and cut reaction time.')
          }
        ],
        mission: q('Ở nhà (việc luộc và mở vung do người lớn làm, con đứng xa bếp): nhờ người lớn luộc hai nắm rau nhỏ như nhau trong hai lần, cùng lượng nước, cùng 8 phút — một lần mở nắp, một lần đậy nắp. Con đặt hai đĩa cạnh nhau, chụp ảnh hoặc tô màu rồi viết 2 câu nhận xét.',
          'At home (let an adult boil and lift the lid while you stand back): ask an adult to boil two equal small bunches in two runs, same water, 8 minutes each — once lid off, once lid on. Place both plates side by side, take a photo or colour a sketch, and write 2 sentences.')
      },
      review: {
        cards: [
          { id: 'c8rx-r1', front: q('Vì sao rau xanh luộc lâu trong nồi đậy nắp lại ngả màu ô liu?', 'Why do greens boiled long in a covered pot turn olive?'),
            back: q('Tế bào vỡ nhả acid nhẹ ra nước; acid lấy mất nguyên tử magnesium ở giữa vòng diệp lục, tạo ra chất mới màu ô liu.', 'Broken cells release mild acid into the water; acid removes magnesium from chlorophyll, forming a new olive pigment.') },
          { id: 'c8rx-r2', front: q('Chiếc nắp nồi ảnh hưởng thế nào tới màu rau khi luộc?', 'How does the pot lid affect the colour of boiled greens?'),
            back: q('Một phần acid nhẹ bay theo hơi nước. Mở nắp thì chúng thoát ra; đậy kín thì hơi đọng dưới vung rồi rơi trở lại nồi.', 'Some mild acid rises with steam. An open lid lets it escape; a closed lid condenses drops that drip back in.') },
          { id: 'c8rx-r3', front: q('Ba yếu tố nào đẩy nhanh tốc độ đổi màu của rau luộc?', 'Which three factors speed up the colour change of boiled greens?'),
            back: q('Nồng độ acid cao hơn, nhiệt độ cao hơn và thời gian luộc lâu hơn đều làm diệp lục đổi màu nhanh hơn.', 'Higher acid concentration, higher temperature, and longer boiling time all make chlorophyll turn olive faster.') },
          { id: 'c8rx-r4', front: q('Vì sao người nấu ăn không khuyên cho baking soda vào nồi luộc rau?', 'Why do cooks advise against adding baking soda to boiling greens?'),
            back: q('Baking soda có tính base giúp trung hoà bớt acid nên rau xanh rực, nhưng base lại làm thành rau mềm nhũn nhớt.', 'Baking soda is a base that neutralises acid to keep greens bright, yet it softens plant walls into mush.') },
          { id: 'c8rx-r5', front: q('Làm thế nào luộc rau vẫn xanh giòn mà không cần thêm chất gì?', 'How can you boil greens bright and crisp without adding anything?'),
            back: q('Dùng nhiều nước, chờ sôi mạnh mới thả rau, mở nắp, vớt sớm rồi trải mỏng hoặc nhúng nước lạnh cho nguội nhanh.', 'Use plenty of water, drop into a rolling boil, keep the lid off, lift early, and spread out or cool quickly.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
