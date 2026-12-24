/* [Qoder-dot11] m8-fractions-alg-ops — Cộng, trừ, nhân, chia phân thức đại số (Chương trình GDPT 2018 lớp 8).
 * Toàn bộ câu hỏi, số liệu và hình tự soạn; bám phạm vi, thứ tự và thuật ngữ chương trình GDPT 2018 lớp 8.
 * Năm cụm kỹ năng, mỗi câu có q.skills + notes ghi tên cụm:
 *   K1 Cộng, trừ hai phân thức cùng mẫu          | K2 Quy đồng rồi cộng, trừ        | K3 Dấu trừ và quy tắc dấu ngoặc
 *   K4 Nhân và chia hai phân thức                | K5 Tính nhanh nhờ tính chất
 * Cơ chế dùng sẵn: q.skills (mọi câu), q.variants (6 câu), o.gate tự soạn (4 câu), ctx.done trong widget khám phá.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, ARROW = S.arrow;
  var INK = '#1e293b', BLUE = '#2563eb', ORANGE = '#ea580c', GREEN = '#15803d',
    RED = '#dc2626', MUTED = '#64748b', PURPLE = '#7c3aed';

  /* ---------- helpers vẽ (chuẩn Luật 91 SVG) ---------- */
  function ln(x1, y1, x2, y2, color, w, dash) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + (w || 3) +
      '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
  }
  function L(x, y, s, color, size, anchor) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 19) +
      '" font-weight="800" fill="' + (color || INK) + '" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' + s + '</text>';
  }
  function biT(x, y, vi, en, color, anchor, viSize, enSize) {
    var vs = viSize || 21, es = enSize || 18, dy = Math.ceil(vs * 1.15) + 1;
    var anc = anchor || 'middle', col = color || INK;
    return '<g class="bi-svg"><text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + anc + '" font-size="' + vs + '" font-weight="800" fill="' + col + '">' + vi + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + dy) + '" text-anchor="' + anc + '" font-size="' + es + '" font-weight="700" fill="' + col + '">' + en + '</text></g>';
  }
  function box(x, y, w, h, fill, stroke, dash) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + fill + '" stroke="' + (stroke || 'none') +
      '" stroke-width="2.5"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
  }
  function frac(cx, cy, top, bottom, o) {
    o = o || {};
    var size = o.size || 18, col = o.fill || INK;
    var w = Math.max(String(top).length, String(bottom).length) * size * 0.56 + 10;
    return '<text x="' + cx + '" y="' + (cy - size * 0.45).toFixed(1) + '" text-anchor="middle" font-size="' + size + '" font-weight="800" fill="' + col + '">' + top + '</text>' +
      ln(cx - w / 2, cy, cx + w / 2, cy, o.bar || col, 2.5) +
      '<text x="' + cx + '" y="' + (cy + size * 1.2).toFixed(1) + '" text-anchor="middle" font-size="' + size + '" font-weight="800" fill="' + (o.den || col) + '">' + bottom + '</text>';
  }
  function bar(x, y, w, h, parts, shaded, fill, edge) {
    var s = '', cw = w / parts, i;
    for (i = 0; i < shaded; i++) s += '<rect x="' + (x + i * cw).toFixed(1) + '" y="' + y + '" width="' + cw.toFixed(1) + '" height="' + h + '" fill="' + fill + '"/>';
    for (i = 1; i < parts; i++) s += ln(x + i * cw, y, x + i * cw, y + h, edge, 1.5);
    return s + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" fill="none" stroke="' + edge + '" stroke-width="2.5"/>';
  }
  function chip(cx, cy, txt, o) {
    o = o || {};
    var size = o.size || 18, w = txt.length * size * 0.56 + 14;
    return '<rect x="' + (cx - w / 2).toFixed(1) + '" y="' + (cy - size * 1.05).toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + (size * 1.8) +
      '" rx="8" fill="' + (o.fill || '#e0f2fe') + '" stroke="' + (o.edge || BLUE) + '" stroke-width="2"' + (o.dash ? ' stroke-dasharray="5 4"' : '') + '/>' +
      '<text x="' + cx + '" y="' + (cy + size * 0.35).toFixed(1) + '" text-anchor="middle" font-size="' + size + '" font-weight="800" fill="' + (o.ink || '#0c4a6e') + '">' + txt + '</text>';
  }
  /** Nét gạch bỏ nhân tử (cố ý nằm trên chữ): data-strike để phép kiểm chữ đè nét nhận ra. */
  function strike(x1, y1, x2, y2) {
    return '<line data-strike="1" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + RED + '" stroke-width="2.5" stroke-linecap="round"/>';
  }
  /** Mũi tên cong bậc ba, đầu mũi theo tiếp tuyến ở điểm cuối. */
  function curve(x1, y1, a, b, c, d, x2, y2, color, dash) {
    var t = Math.atan2(y2 - d, x2 - c), H = 12;
    var hx = (x2 - H * Math.cos(t - 0.5)).toFixed(1), hy = (y2 - H * Math.sin(t - 0.5)).toFixed(1);
    var kx = (x2 - H * Math.cos(t + 0.5)).toFixed(1), ky = (y2 - H * Math.sin(t + 0.5)).toFixed(1);
    return '<path data-from="' + x1 + '" data-to="' + x2 + '" d="M' + x1 + ' ' + y1 + ' C' + a + ' ' + b + ' ' + c + ' ' + d + ' ' + x2 + ' ' + y2 + '" fill="none" stroke="' + color +
      '" stroke-width="3" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>' +
      '<path d="M' + hx + ' ' + hy + ' L' + x2 + ' ' + y2 + ' L' + kx + ' ' + ky + '" fill="none" stroke="' + color + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  /* ---------- bước 1: mở đầu ---------- */
  var figHook = card(
    box(118, 22, 270, 92, '#ffffff', MUTED, '6 5') +
    frac(48, 68, 'x', 'x + 1', { fill: BLUE }) +
    L(100, 76, '−', INK, 24) +
    frac(160, 68, '1', 'x − 1', { fill: ORANGE }) + L(205, 76, '+', INK, 20) +
    frac(250, 68, 'x', 'x + 1', { fill: BLUE }) + L(296, 76, '−', INK, 20) +
    frac(345, 68, '1', 'x − 1', { fill: ORANGE }) +
    biT(200, 146, 'P bằng bao nhiêu?', 'What is P equal to?', PURPLE),
    186);

  /* ---------- bước 3: chuỗi suy luận ---------- */
  /* K1: cùng mẫu thì đếm tử (đổi ví dụ khác p-same-add và p-bracket để không lộ đáp án) */
  var c1a = card(bar(90, 22, 250, 30, 7, 2, '#bfdbfe', BLUE) + L(78, 43, '2/7', BLUE, 18, 'end') +
    bar(90, 68, 250, 30, 7, 3, '#fed7aa', ORANGE) + L(78, 89, '3/7', ORANGE, 18, 'end') +
    bar(90, 114, 250, 30, 7, 5, '#bbf7d0', GREEN) + L(78, 135, '5/7', GREEN, 18, 'end') +
    biT(200, 178, 'Cùng cỡ ô nên đếm ô được', 'Same cell size, so cells count', MUTED), 218);
  var c1b = card(
    frac(70, 78, '3x', 'x − 4', { fill: BLUE }) + L(126, 86, '+', INK, 22) +
    frac(196, 78, '5', 'x − 4', { fill: ORANGE }) + L(254, 86, '=', INK, 22) +
    frac(326, 78, '3x + 5', 'x − 4', { fill: GREEN }) +
    biT(200, 152, 'Cộng tử, giữ nguyên mẫu', 'Add the tops, keep the bottom', MUTED), 192);
  var c1c = card(
    frac(65, 74, '3x + 6', 'x + 2', { fill: BLUE }) + L(132, 82, '=', INK, 22) +
    frac(215, 74, '3(x + 2)', 'x + 2', { fill: ORANGE }) + L(296, 82, '=', INK, 22) +
    L(345, 86, '3', GREEN, 28) +
    strike(202, 72, 250, 54) + strike(190, 101, 240, 84) +
    biT(200, 150, 'Tử và mẫu chung nhân tử thì cắt', 'Cancel the shared factor', MUTED), 190);

  /* K2: khác mẫu thì phải cắt lại ô */
  var c2a = card(bar(90, 22, 250, 30, 2, 1, '#bfdbfe', BLUE) + L(78, 43, '1/2', BLUE, 18, 'end') +
    bar(90, 72, 250, 30, 3, 1, '#fed7aa', ORANGE) + L(78, 93, '1/3', ORANGE, 18, 'end') +
    L(368, 66, '≠', RED, 26) +
    biT(200, 138, 'Ô khác cỡ: chưa cộng ô được', 'Different cell sizes: cannot add yet', RED), 178);
  var c2b = card(bar(90, 20, 250, 30, 6, 3, '#bfdbfe', BLUE) + L(78, 41, '3/6', BLUE, 18, 'end') +
    bar(90, 64, 250, 30, 6, 2, '#fed7aa', ORANGE) + L(78, 85, '2/6', ORANGE, 18, 'end') +
    bar(90, 108, 250, 30, 6, 5, '#bbf7d0', GREEN) + L(78, 129, '5/6', GREEN, 18, 'end') +
    biT(200, 172, 'Cắt cả hai thanh thành 6 ô', 'Recut both bars into 6 cells', MUTED), 212);
  var c2c = card(
    frac(56, 56, '5', 'x² − 4', { fill: BLUE }) + ARROW(102, 56, 156, 56, MUTED, 4) +
    frac(246, 56, '5', '(x − 2)(x + 2)', { fill: BLUE, size: 18 }) +
    L(360, 62, '× 1', GREEN, 18) +
    frac(56, 140, '3', 'x − 2', { fill: ORANGE }) + ARROW(102, 140, 156, 140, MUTED, 4) +
    frac(246, 140, '3(x + 2)', '(x − 2)(x + 2)', { fill: ORANGE, size: 18 }) +
    L(360, 146, '×(x+2)', RED, 18) +
    biT(200, 204, 'Nhân tử phụ là (x + 2)', 'The extra factor is (x + 2)', MUTED), 244);

  /* K4: nhân và chia */
  var c3a = card(
    frac(70, 74, 'A', 'B', { fill: INK }) + L(122, 82, '·', INK, 24) +
    frac(185, 74, 'C', 'D', { fill: INK }) + L(248, 82, '=', INK, 22) +
    frac(330, 74, 'AC', 'BD', { fill: GREEN }) +
    biT(200, 148, 'Tử nhân tử, mẫu nhân mẫu', 'Top times top, bottom times bottom', MUTED), 188);
  var c3b = card(
    frac(70, 76, '3x', 'x + 2', { fill: BLUE }) + L(128, 84, '·', INK, 24) +
    frac(205, 76, 'x + 2', '6x²', { fill: ORANGE }) + L(276, 84, '=', INK, 22) +
    frac(340, 76, '1', '2x', { fill: GREEN }) +
    strike(46, 103, 94, 86) + strike(181, 73, 229, 56) +
    biT(200, 152, 'Cắt nhân tử chung trước khi nhân', 'Cancel the shared factor first', MUTED), 192);
  var c3c = card(
    frac(96, 56, 'A', 'B', { fill: INK }) + L(152, 64, ':', INK, 22) +
    frac(220, 56, 'C', 'D', { fill: ORANGE }) + L(338, 60, 'C/D ≠ 0', RED, 18) +
    L(60, 158, '=', MUTED, 22) +
    frac(126, 150, 'A', 'B', { fill: INK }) + L(182, 158, '·', INK, 24) +
    frac(250, 150, 'D', 'C', { fill: GREEN }) +
    ARROW(224, 90, 243, 122, GREEN, 3.5) +
    biT(200, 210, 'Phân thức nghịch đảo', 'The reciprocal fraction', GREEN), 250);

  /* K3: dấu và ngoặc */
  var c4a = card(
    frac(58, 56, '1', 'x', { fill: BLUE }) + L(96, 64, '+', INK, 20) +
    frac(138, 56, '1', 'y', { fill: ORANGE }) + L(182, 64, '−', INK, 20) +
    frac(228, 56, '1', 'x', { fill: BLUE }) + L(282, 64, '=', INK, 22) +
    L(340, 63, '1/y', GREEN, 20) +
    curve(58, 88, 78, 128, 208, 128, 228, 88, PURPLE, '6 5') +
    biT(200, 150, 'Đổi chỗ kèm theo dấu', 'Move a term with its sign', PURPLE), 190);
  /* từng kí tự đặt riêng để hai mũi tên chỉ đúng B và C trong ngoặc */
  var c4b = card(
    [[84, '−', RED], [108, '('], [130, 'B', BLUE], [156, '−'], [182, 'C', ORANGE], [204, ')'], [232, '='], [262, '−B', BLUE], [292, '+'], [318, 'C', ORANGE]].map(function (p) {
      return L(p[0], 72, p[1], p[2] || INK, 20);
    }).join('') +
    curve(84, 52, 90, 26, 122, 22, 130, 50, RED) + curve(84, 52, 92, 4, 170, 4, 182, 50, RED) +
    biT(200, 116, 'Cả hai hạng tử đều đổi dấu', 'Every term inside changes sign', RED) +
    L(200, 178, '+ ( B − C ) = B − C', MUTED, 19), 196);

  /* ---------- hình cho các câu kiểm tra ---------- */
  var figSame = card(
    bar(90, 22, 250, 30, 7, 2, '#bfdbfe', BLUE) + L(78, 43, '2/7', BLUE, 18, 'end') +
    bar(90, 66, 250, 30, 7, 3, '#fed7aa', ORANGE) + L(78, 87, '3/7', ORANGE, 18, 'end') +
    ln(90, 108, 90, 118, GREEN, 3) + ln(90, 118, 340, 118, GREEN, 3) + ln(340, 108, 340, 118, GREEN, 3) +
    biT(200, 148, 'Bảy ô bằng nhau, không đổi', 'Seven equal cells, unchanged', GREEN), 188);

  /* check-mtc: mẫu chung Nam ghép và một ô trống, không in nhân tử còn thiếu */
  var figMtc = card(
    chip(84, 58, '(x − 3)', { size: 20 }) + L(148, 65, '·', INK, 24) + chip(212, 58, '(x + 1)', { size: 20 }) + L(276, 65, '·', INK, 24) +
    '<rect x="294" y="37" width="60" height="36" rx="8" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="2.5" stroke-dasharray="5 4"/>' +
    L(324, 63, '?', ORANGE, 22) +
    biT(200, 112, 'Còn thiếu gì?', 'What is missing?', MUTED), 152);

  var figMult = card(
    frac(84, 62, 'x + 1', 'x', { fill: INK, size: 20 }) + L(152, 70, ':', INK, 24) +
    frac(206, 62, '2', 'x', { fill: ORANGE, size: 20 }) + L(262, 70, '=', INK, 22) +
    L(320, 71, '?', PURPLE, 26), 112);

  var figFast = card(
    frac(62, 56, '1', '2', { fill: BLUE, size: 20 }) + L(104, 64, '+', INK, 20) +
    frac(148, 56, '1', '6', { fill: BLUE, size: 20 }) + L(192, 64, '+', INK, 20) +
    frac(238, 56, '1', '12', { fill: BLUE, size: 20 }) + L(286, 64, '=', INK, 22) +
    L(332, 66, '?', GREEN, 26) +
    biT(200, 122, 'Viết mỗi số hạng thành một hiệu', 'Write each term as a difference', MUTED), 162);

  /* p-mtc-choose: KHÔNG in sẵn mẫu thức chung hay bộ 3 nhân tử đáp án */
  var figChoose = card(
    frac(105, 56, '1', 'x² − 9', { fill: ORANGE, size: 19 }) +
    L(200, 60, ';', MUTED, 22) +
    frac(295, 56, '1', 'x² + 5x + 6', { fill: BLUE, size: 19 }) +
    ARROW(105, 96, 165, 134, ORANGE, 3) + ARROW(295, 96, 235, 134, BLUE, 3) +
    box(90, 140, 220, 64, '#fff7ed', ORANGE, '7 5') +
    biT(200, 166, 'Mẫu chung = ?', 'Common bottom = ?', ORANGE), 216);

  /* hai chặng sông của a-boat: chỉ ghi dữ kiện, không ghi vận tốc từng chặng */
  var figBoat = card(
    '<rect x="16" y="12" width="368" height="88" rx="10" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="2"/>' +
    '<path d="M30,86 Q55,80 80,86 T130,86 T180,86 T230,86 T280,86 T330,86 T370,86" fill="none" stroke="#60a5fa" stroke-width="2.5"/>' +
    '<path d="M40,56 L82,56 L74,66 L46,66 Z" fill="' + BLUE + '"/><path d="M56,42 L56,56 L70,56 Z" fill="#93c5fd" stroke="' + BLUE + '" stroke-width="2"/>' +
    ARROW(94, 54, 136, 54, BLUE, 3.5) +
    biT(262, 42, 'Xuôi dòng 12 km', 'Downstream 12 km', BLUE) +
    '<rect x="16" y="112" width="368" height="88" rx="10" fill="#ffedd5" stroke="' + ORANGE + '" stroke-width="2"/>' +
    '<path d="M30,186 Q55,180 80,186 T130,186 T180,186 T230,186 T280,186 T330,186 T370,186" fill="none" stroke="#fb923c" stroke-width="2.5"/>' +
    '<path d="M318,156 L360,156 L354,166 L326,166 Z" fill="' + ORANGE + '"/><path d="M344,142 L344,156 L330,156 Z" fill="#fdba74" stroke="' + ORANGE + '" stroke-width="2"/>' +
    ARROW(306, 154, 264, 154, ORANGE, 3.5) +
    biT(138, 142, 'Ngược dòng 12 km', 'Upstream 12 km', ORANGE) +
    biT(200, 228, 'Nước lặng: canô chạy 8 km/h', 'Still water: boat at 8 km/h', INK) +
    biT(200, 282, 'Dòng nước: x km/h', 'Current: x km/h', INK), 318);

  /* p-bracket: chỉ hai phân thức của đề, không gợi bước làm */
  var figBracket = card(
    frac(84, 60, '6x + 1', 'x + 2', { fill: BLUE, size: 20 }) +
    L(154, 67, '−', INK, 24) +
    frac(226, 60, '2x − 7', 'x + 2', { fill: ORANGE, size: 20 }) +
    L(292, 67, '=', INK, 22) + L(338, 69, '?', PURPLE, 26), 110);

  /* a-mult-poly: thẻ nhân tử thực tế thay vì hộp chữ thuần */
  var figMultPoly = card(
    biT(200, 28, 'Tử nhân tử, mẫu nhân mẫu', 'Top times top, bottom times bottom', BLUE) +
    chip(118, 86, '(2x − 1)', { fill: '#dbeafe', edge: BLUE, ink: '#1e3a8a', size: 19 }) +
    L(200, 92, '·', INK, 24) +
    chip(282, 86, '(x − 1)', { fill: '#dbeafe', edge: BLUE, ink: '#1e3a8a', size: 19 }) +
    ln(48, 118, 352, 118, INK, 4) +
    chip(118, 152, '(x + 3)', { fill: '#fef3c7', edge: ORANGE, ink: '#7c2d12', size: 19 }) +
    L(200, 158, '·', INK, 24) +
    chip(282, 152, '2x', { fill: '#fef3c7', edge: ORANGE, ink: '#7c2d12', size: 19 }) +
    biT(200, 210, 'Khai triển tử: (2x − 1)(x − 1) = ?', 'Expand top: (2x − 1)(x − 1) = ?', GREEN), 250);

  /* ---------- tóm tắt ---------- */
  var figSummary = card(
    box(92, 8, 216, 58, '#ede9fe', PURPLE) + biT(200, 32, 'Bốn phép tính', 'Four operations', PURPLE) +
    ln(200, 66, 200, 76, MUTED, 2.5) + ln(20, 76, 20, 314, MUTED, 2.5) + ln(20, 76, 200, 76, MUTED, 2.5) +
    ln(20, 110, 36, 110, MUTED, 2.5) + ln(20, 178, 36, 178, MUTED, 2.5) + ln(20, 246, 36, 246, MUTED, 2.5) + ln(20, 314, 36, 314, MUTED, 2.5) +
    box(36, 82, 352, 58, '#ffffff', BLUE) + biT(212, 106, 'Cùng mẫu → cộng tử', 'Same bottom → add tops', BLUE) +
    box(36, 150, 352, 58, '#ffffff', ORANGE) + biT(212, 174, 'Khác mẫu → quy đồng', 'Different → common bottom', ORANGE) +
    box(36, 218, 352, 58, '#ffffff', GREEN) + biT(212, 242, 'Nhân → cắt nhân tử', 'Multiply → cancel first', GREEN) +
    box(36, 286, 352, 58, '#ffffff', RED) + biT(212, 310, 'Chia → lật phân thức', 'Divide → flip divisor', RED), 356);
  var kp1 = card(frac(90, 56, 'A', 'M', { fill: INK }) + L(138, 62, '+', INK, 20) + frac(192, 56, 'B', 'M', { fill: INK }) +
    L(242, 62, '=', INK, 20) + frac(310, 56, 'A + B', 'M', { fill: GREEN }), 116);
  var kp2 = card(L(104, 40, '(x − 7)²', BLUE, 19) + L(282, 40, '(x − 7)(x + 2)', ORANGE, 19) +
    ['(x − 7)', '(x − 7)', '(x + 2)'].map(function (f, i) { return chip(104 + 96 * i, 88, f, { fill: '#dcfce7', edge: GREEN, ink: '#14532d' }); }).join('') +
    biT(200, 142, 'Mỗi nhân tử lấy số lần nhiều nhất', 'Highest count of each factor', MUTED), 182);
  var kp3 = card(L(200, 48, '− ( B − C )', INK, 20) + L(200, 96, '= −B + C', RED, 20), 116);
  var kp4 = card(frac(110, 56, 'C', 'D', { fill: ORANGE }) +
    '<path d="M132 88 C 165 108 215 108 250 88" fill="none" stroke="' + GREEN + '" stroke-width="3" stroke-dasharray="6 5"/>' +
    frac(272, 56, 'D', 'C', { fill: GREEN }), 116);
  var kp5 = card(L(200, 46, 'x = 4', INK, 20) + strike(172, 52, 228, 28) +
    biT(200, 96, 'Mẫu cũ vẫn phải khác 0', 'Old bottom stays nonzero', RED), 136);

  var B = function (vi, en) { return { vi: vi, en: en }; };
  var notes = function (vi, en) { return { vi: vi, en: en }; };

  root.KL.registerLesson({
    id: 'm8-fractions-alg-ops',
    version: 5,
    minutes: 30,
    summary: B('Bốn phép tính với phân thức: cùng mẫu thì cộng tử, khác mẫu thì quy đồng trước; nhân thì cắt, chia thì lật; bỏ ngoặc có dấu trừ thì đổi dấu.',
      'Four operations on algebraic fractions: add tops over a shared bottom, find a common bottom first, cancel before multiplying, flip to divide.'),
    terms: [
      { vi: 'mẫu thức chung', en: 'common denominator', note: B('Mẫu chia hết cho từng mẫu thức của hai phân thức.', 'A bottom divisible by each of the two denominators.') },
      { vi: 'nhân tử phụ', en: 'extra factor', note: B('Nhân tử phải nhân thêm vào cả tử lẫn mẫu khi quy đồng.', 'What a top and bottom must both be multiplied by.') },
      { vi: 'phân thức đối', en: 'opposite fraction', note: B('A/B và −A/B; tổng của chúng bằng 0.', 'A/B and −A/B; their sum is 0.') },
      { vi: 'phân thức nghịch đảo', en: 'reciprocal fraction', note: B('Nghịch đảo của A/B (A ≠ 0) là B/A, vì A/B · B/A = 1.', 'The reciprocal of A/B (A ≠ 0) is B/A, because A/B · B/A = 1.') },
      { vi: 'quy tắc dấu ngoặc', en: 'bracket rule', note: B('Trước ngoặc có dấu trừ thì đổi dấu mọi hạng tử trong ngoặc.', 'A minus before a bracket flips every term inside.') },
      { vi: 'điều kiện xác định', en: 'condition for the fraction to be defined', note: B('Giá trị của biến để mọi mẫu thức đều khác 0.', 'Values of the variable that keep every bottom nonzero.') },
      { vi: 'rút gọn phân thức', en: 'simplify a fraction', note: B('Chia cả tử lẫn mẫu cho cùng một nhân tử chung.', 'Divide top and bottom by the same common factor.') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Quy đồng rồi cộng, trừ phân thức khác mẫu', en: 'Adding and subtracting unlike rational terms' },
        url: 'https://www.youtube.com/watch?v=iifgCKCL8fc' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Cộng và trừ hai phân thức có cùng mẫu thức', en: 'Adding and subtracting like algebraic fractions' },
        url: 'https://www.youtube.com/watch?v=9PYoILUKVvM' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Quy tắc nhân hai phân thức và rút gọn kết quả', en: 'Multiplying algebraic fractions and simplifying' },
        url: 'https://www.youtube.com/watch?v=0c7VgO-29xg' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: B('Cộng và trừ phân thức', 'Adding and subtracting rational expressions'),
        url: 'https://www.youtube.com/results?search_query=adding%20and%20subtracting%20rational%20expressions' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: B('Nhân và chia phân thức', 'Multiplying and dividing rational expressions'),
        url: 'https://www.youtube.com/results?search_query=multiplying%20and%20dividing%20rational%20expressions' }
    ],
    steps: {
      /* ---------- 1. MỞ ĐẦU ---------- */
      hook: {
        scenario: B('Bách nhìn biểu thức P rồi nói: "Không cần tính, P bằng 0." Trong ngoặc vuông có hai phân thức giống hệt nhau, một cộng một trừ.',
          'Bach looks at P and says: "No calculation needed, P is 0." Inside the square bracket two fractions look exactly alike, one added and one subtracted.'),
        figure: { svg: figHook, alt: B('P bằng x/(x + 1) trừ đi ngoặc vuông chứa 1/(x − 1) cộng x/(x + 1) trừ 1/(x − 1).',
          'P equals x/(x + 1) minus a bracket holding 1/(x − 1) plus x/(x + 1) minus 1/(x − 1).') },
        prompt: B('Theo con, Bách nói đúng hay sai?', 'Is Bach right or wrong?'),
        options: [{ text: B('Đúng, P = 0', 'Right, P = 0') }, { text: B('Sai rồi, P = x/(x + 1)', 'Wrong, P = x/(x + 1)') },
          { text: B('Sai rồi, P = 1/(x − 1)', 'Wrong, P = 1/(x − 1)') }],
        answer: 0,
        reveal: B('Trong ngoặc có 1/(x − 1) rồi trừ chính nó, hai phân thức ấy triệt tiêu, nên ngoặc vuông còn lại đúng bằng x/(x + 1). Lấy x/(x + 1) trừ đi chính nó thì được 0, với x ≠ 1 và x ≠ −1. Cả biểu thức dài đến thế mà giá trị luôn bằng 0, miễn là x ≠ 1 và x ≠ −1.',
          'The bracket adds 1/(x − 1) and then subtracts it, so they cancel and the bracket is exactly x/(x + 1). A fraction minus itself is 0, for x ≠ 1 and x ≠ −1. The whole long expression is always 0, as long as x ≠ 1 and x ≠ −1.')
      },
      /* ---------- 2. KHÁM PHÁ ---------- */
      explore: {
        intro: B('Muốn cộng hai phân thức, con cần một mẫu chung. Con hãy ghép mẫu chung từ các nhân tử, rồi xem mỗi phân thức còn thiếu nhân tử nào.',
          'To add two fractions, you need one common bottom. Build it from the factors, then see which factor each fraction is missing.'),
        widget: 'm8-fractions-alg-ops/mtc-board',
        tasks: [
          { id: 'build', text: B('Ghép mẫu chung gọn nhất cho Cặp 1.', 'Build the smallest common bottom for Pair 1.'), auto: true },
          { id: 'extra', text: B('Ghép mẫu chung cho Cặp 2, rồi xem mỗi phân thức phải nhân thêm gì.', 'Build a common bottom for Pair 2, then see what each fraction must be multiplied by.'), auto: true },
          { id: 'repeat', text: B('Ghép mẫu chung gọn nhất cho Cặp 3: có một nhân tử phải lấy hai lần.', 'Build the smallest common bottom for Pair 3: one factor has to be taken twice.'), auto: true }
        ]
      },
      /* ---------- 3. VÌ SAO ---------- */
      why: {
        blocks: [
          { type: 'chain', title: B('Cùng mẫu thì chỉ đếm tử', 'Same bottom: just count tops'), items: [
            { svg: c1a, alt: B('Ba thanh dài bằng nhau, mỗi thanh chia 7 ô: thanh thứ nhất tô 2 ô, thanh thứ hai tô 3 ô, thanh thứ ba tô 5 ô.',
                'Three equal bars each split into 7 cells: 2 shaded, then 3 shaded, giving 5 shaded.'),
              text: B('Hai thanh cùng chia 7 ô nên đếm được: 2 ô rồi thêm 3 ô là 5 ô.', 'Both bars are split into 7 cells, so counting works: 2 cells then 3 more make 5.') },
            { svg: c1b, alt: B('Phân thức 3x/(x − 4) cộng phân thức 5/(x − 4) bằng (3x + 5)/(x − 4).',
                'The fraction 3x/(x − 4) plus the fraction 5/(x − 4) equals (3x + 5)/(x − 4).'),
              text: B('Với phân thức cũng vậy: cộng hai tử, giữ nguyên mẫu vì mẫu chỉ cỡ ô.', 'Fractions behave the same way: add the tops and keep the bottom, which only fixes the cell size.') },
            { svg: c1c, alt: B('Phân thức 3x + 6 trên x + 2 viết thành 3(x + 2) trên x + 2 rồi cắt đi, còn 3.',
                'The fraction 3x + 6 over x + 2 is written as 3(x + 2) over x + 2, then cancelled, leaving 3.'),
              text: B('Viết tử thành nhân tử để cắt: 3x + 6 = 3(x + 2), kết quả là 3.', 'Factor the top before cancelling: 3x + 6 = 3(x + 2), so the answer is 3.') }
          ] },
          { type: 'chain', title: B('Khác mẫu thì phải cắt lại ô', 'Different bottoms: recut the cells'), items: [
            { svg: c2a, alt: B('Thanh thứ nhất chia đôi tô 1 ô, thanh thứ hai chia ba tô 1 ô, giữa hai thanh là dấu khác.',
                'One bar halved with 1 shaded cell, one bar in thirds with 1 shaded cell, a not-equal sign between them.'),
              text: B('Thanh 1/2 và thanh 1/3 có ô khác cỡ, nên chưa cộng ô được.', 'The 1/2 bar and the 1/3 bar have differently sized cells, so their cells cannot be added.') },
            { svg: c2b, alt: B('Ba thanh bằng nhau chia 6 ô: tô 3 ô, tô 2 ô, rồi tô 5 ô.',
                'Three equal bars split into 6 cells: 3 shaded, 2 shaded, then 5 shaded.'),
              text: B('Cắt cả hai thanh thành 6 ô thì 3/6 + 2/6 = 5/6.', 'Recut both bars into 6 cells and 3/6 + 2/6 = 5/6.') },
            { svg: c2c, alt: B('5 trên x² − 4 giữ nguyên; 3 trên x − 2 đổi thành 3(x + 2) trên (x − 2)(x + 2).',
                '5 over x² − 4 stays as it is; 3 over x − 2 becomes 3(x + 2) over (x − 2)(x + 2).'),
              text: B('Mẫu x² − 4 đã chứa x − 2, nên phân thức sau chỉ thiếu nhân tử phụ (x + 2).', 'x² − 4 already contains x − 2, so the second fraction only misses the extra factor (x + 2).') }
          ] },
          { type: 'widget', widget: 'm8-fractions-alg-ops/bar-lab' },
          { type: 'callout', kind: 'model', text: B('Thanh ô chỉ là **hình ảnh** của quy đồng: phân thức có biến ở mẫu, nên sau khi tính còn phải kiểm tra mẫu khác 0.',
            'The bars are only a **picture** of the common bottom: algebraic denominators contain a variable, so a bottom must still be checked as nonzero.') },
          { type: 'chain', title: B('Nhân thì cắt, chia thì lật', 'Multiply by cancelling, divide by flipping'), items: [
            { svg: c3a, alt: B('A trên B nhân C trên D bằng AC trên BD.', 'A over B times C over D equals AC over BD.'),
              text: B('Nhân hai phân thức: tử nhân tử, mẫu nhân mẫu, rồi rút gọn.', 'Multiply fractions: top with top, bottom with bottom, then simplify.') },
            { svg: c3b, alt: B('3x trên x + 2 nhân x + 2 trên 6x² bằng 1 trên 2x, hai nhân tử x + 2 bị gạch chéo.',
                '3x over x + 2 times x + 2 over 6x² equals 1 over 2x, with the two x + 2 factors crossed out.'),
              text: B('Cắt nhân tử chung (x + 2) và 3x với 6x² trước khi nhân, còn 1/(2x).', 'Cancel the shared (x + 2) and 3x against 6x² first, leaving 1/(2x).') },
            { svg: c3c, alt: B('A trên B chia C trên D bằng A trên B nhân D trên C, kèm điều kiện C/D khác 0.',
                'A over B divided by C over D equals A over B times D over C, with the condition that C/D is not 0.'),
              text: B('Chia là nhân với phân thức nghịch đảo: lật phân thức sau dấu ":" và cần C/D ≠ 0.', 'Dividing means multiplying by the reciprocal: flip the fraction after ":" and require C/D ≠ 0.') }
          ] },
          { type: 'chain', title: B('Dấu đi theo hạng tử', 'The sign travels with the term'), items: [
            { svg: c4a, alt: B('1/x + 1/y − 1/x đổi chỗ thành 1/x − 1/x + 1/y, mũi tên đi từ 1/x thứ nhất tới 1/x thứ hai, kết quả 1/y.',
                '1/x + 1/y − 1/x reordered as 1/x − 1/x + 1/y, with an arrow from the first 1/x to the second, giving 1/y.'),
              text: B('Đổi chỗ một hạng tử phải mang theo dấu của nó, nên 1/x + 1/y − 1/x = 1/y.', 'Moving a term carries its sign along, so 1/x + 1/y − 1/x = 1/y.') },
            { svg: c4b, alt: B('Âm của ngoặc B trừ C bằng −B cộng C, hai mũi tên đỏ từ dấu trừ tới cả hai hạng tử.',
                'Minus the bracket B minus C equals −B plus C, with two red arrows from the minus to both terms.'),
              text: B('Trước ngoặc có dấu trừ thì mọi hạng tử trong ngoặc đổi dấu, không chỉ hạng tử đầu.', 'A minus before a bracket flips every term inside, not just the first one.') }
          ] },
          { type: 'callout', kind: 'myth', text: B('"**Cộng cả tử lẫn mẫu** cho ra tổng.' + '"' + ' Sai. Thử với 1/2 + 1/2: cộng cả hai thì được 2/4 = 1/2, tức là cộng thêm mà số không nhích lên.',
            '**Add tops and bottoms together** gives the sum. Wrong. Try 1/2 + 1/2: that way gives 2/4 = 1/2, so adding changed nothing.') },
          { type: 'callout', kind: 'tip', text: B('Muốn cắt thì phải có **nhân tử**, mà tổng như 3x + 2 chưa phải nhân tử. Phân tích thành nhân tử rồi mới cắt.',
              'Cancelling needs a **factor**, and a sum like 3x + 2 is not one. Factor first, then cancel.') },
          { type: 'check', question: {
            id: 'check-same-den', type: 'mcq', kind: 'explain', skills: ['reason', 'visual'],
            notes: notes('Cụm 1 · Cộng, trừ hai phân thức cùng mẫu · kiểm tra hiểu', 'Cluster 1 · adding and subtracting same-denominator fractions · understanding check'),
            prompt: B('Hai thanh trong hình cùng chia 7 ô nên cộng được ngay. Cặp phân thức nào cũng cộng được ngay, không cần quy đồng?', 'Both bars have 7 cells, so they add at once. Which pair also adds at once, with no common bottom to find?'),
            figure: { svg: figSame, alt: B('Hai thanh cùng chia 7 ô, phía dưới là ngoặc ghi bảy ô bằng nhau không đổi.',
              'Two bars both split into 7 cells, with a brace under them saying the seven equal cells are unchanged.') },
            options: [
            { text: B('5/(x − 3) và x/(−3 + x)', '5/(x − 3) and x/(−3 + x)'), correct: true,
              feedback: B('Đúng. −3 + x chính là x − 3, nên hai mẫu giống nhau.', 'Right. −3 + x is just x − 3, so the two bottoms are the same.') },
            { text: B('5/(x − 3) và 5/(x + 3)', '5/(x − 3) and 5/(x + 3)'),
              feedback: B('Hai tử giống nhau, còn hai mẫu khác nhau. Mẫu mới quyết định có phải quy đồng không.', 'The tops match but the bottoms differ. The bottoms decide whether you need a common one.') },
            { text: B('x/(x − 3) và 1/(2(x − 3))', 'x/(x − 3) and 1/(2(x − 3))'),
              feedback: B('Mẫu sau gấp đôi mẫu trước, nên phải nhân cả tử lẫn mẫu của x/(x − 3) với 2.', 'The second bottom is twice the first, so x/(x − 3) must be multiplied by 2 on top and bottom.') },
            { text: B('5/(x − 3) và x/(3 − x)', '5/(x − 3) and x/(3 − x)'),
              feedback: B('3 − x là số đối của x − 3, nên phải đổi dấu trước khi cộng.', '3 − x is the opposite of x − 3, so a sign change comes first.') }
          ],
            explain: B('Hai mẫu bằng nhau thì cộng tử, giữ mẫu. Ở đây tổng là (5 + x)/(x − 3).', 'With equal bottoms, add the tops and keep the bottom. Here the sum is (5 + x)/(x − 3).')} },
          { type: 'check', question: {
            id: 'check-mtc', type: 'mcq', kind: 'explain', skills: ['concept', 'visual'],
            notes: notes('Cụm 2 · Quy đồng rồi cộng, trừ · kiểm tra hiểu', 'Cluster 2 · common denominator first · understanding check'),
            prompt: B('Nam ghép mẫu chung (x − 3)(x + 1) cho 1/(x² − 3x) và 2/(x + 1). Mẫu chung này còn thiếu gì?', 'Nam builds the common bottom (x − 3)(x + 1) for 1/(x² − 3x) and 2/(x + 1). What is it still missing?'),
            figure: { svg: figMtc, alt: B('Hai khối x − 3 và x + 1 của mẫu chung, bên cạnh là một ô dấu hỏi.',
              'Blocks x − 3 and x + 1 of the common bottom, with a question-mark box beside them.') },
            options: [
            { text: B('Nhân tử x', 'The factor x'), correct: true,
              feedback: B('Đúng. x² − 3x = x(x − 3), nên mẫu chung phải có cả x.', 'Right. x² − 3x = x(x − 3), so the common bottom needs x as well.') },
            { text: B('Nhân tử 3', 'The factor 3'),
              feedback: B('3 chỉ là một hạng tử trong x − 3, không phải nhân tử của x² − 3x.', '3 is only a term inside x − 3, not a factor of x² − 3x.') },
            { text: B('Không thiếu gì', 'Nothing at all'),
              feedback: B('Con phân tích x² − 3x thành nhân tử rồi so với mẫu chung của Nam.', 'Factor x² − 3x, then compare it with Nam\'s common bottom.') }
          ],
            explain: B('x² − 3x = x(x − 3). Mẫu chung gọn nhất là x(x − 3)(x + 1).', 'x² − 3x = x(x − 3). The smallest common bottom is x(x − 3)(x + 1).')} },
          { type: 'check', question: {
            id: 'check-sign', type: 'mcq', kind: 'what-if', skills: ['reason', 'concept'],
            notes: notes('Cụm 3 · Dấu trừ và quy tắc dấu ngoặc · kiểm tra hiểu', 'Cluster 3 · minus signs and brackets · understanding check'),
            prompt: B('Bỏ hết ngoặc trong A − [B − (B + C)]. Trong kết quả, hạng tử C thế nào?', 'Remove all brackets in A − [B − (B + C)]. What happens to C in the result?'),
            options: [
            { text: B('Mang dấu cộng', 'It has a plus sign'), correct: true,
              feedback: B('Đúng. C qua hai dấu trừ nên đổi dấu hai lần: kết quả là A + C.', 'Right. C passes two minus signs, so it flips twice: the result is A + C.') },
            { text: B('Mang dấu trừ', 'It has a minus sign'),
              feedback: B('Con mới đổi dấu một lần. C nằm trong cả ngoặc tròn lẫn ngoặc vuông.', 'You flipped it once. C sits inside both the round and the square bracket.') },
            { text: B('Bị triệt tiêu', 'It cancels out'),
              feedback: B('Chỉ B triệt tiêu với B. C không có hạng tử nào đối với nó.', 'Only B cancels with B. Nothing in the expression is the opposite of C.') }
          ],
            explain: B('A − [B − (B + C)] = A − [B − B − C] = A − [−C] = A + C.', 'A − [B − (B + C)] = A − [B − B − C] = A − [−C] = A + C.')} },
          { type: 'check', question: {
            id: 'check-mult', type: 'mcq', kind: 'explain', skills: ['concept'],
            notes: notes('Cụm 4 · Nhân và chia phân thức · kiểm tra hiểu', 'Cluster 4 · multiplying and dividing fractions · understanding check'),
            prompt: B('Tính (x + 1)/x : 2/x, với x ≠ 0.', 'Work out (x + 1)/x : 2/x, for x ≠ 0.'),
            figure: { svg: figMult, alt: B('Phép chia phân thức (x + 1)/x cho 2/x, kết quả là dấu hỏi.',
              'The fraction (x + 1)/x divided by 2/x, with a question mark for the result.') },
            options: [
            { text: B('(x + 1)/2', '(x + 1)/2'), correct: true,
              feedback: B('Đúng. (x + 1)/x · x/2, cắt x còn (x + 1)/2.', 'Right. (x + 1)/x · x/2, then x cancels and (x + 1)/2 is left.') },
            { text: B('2/(x + 1)', '2/(x + 1)'),
              feedback: B('Con lật phân thức đứng trước. Phân thức cần lật là số chia 2/x.', 'You flipped the first fraction. The one to flip is the divisor 2/x.') },
            { text: B('2(x + 1)/x²', '2(x + 1)/x²'),
              feedback: B('Con nhân luôn với 2/x mà chưa lật thành x/2.', 'You multiplied by 2/x without turning it into x/2.') }
          ],
            explain: B('Chia cho 2/x là nhân với x/2. Thử x = 1: 2 : 2 = 1 và (1 + 1)/2 = 1.', 'Dividing by 2/x means multiplying by x/2. Test x = 1: 2 : 2 = 1 and (1 + 1)/2 = 1.')} },
          { type: 'check', question: {
            id: 'check-fast', type: 'mcq', kind: 'predict', skills: ['reason', 'compute'],
            notes: notes('Cụm 5 · Tính nhanh nhờ tính chất · kiểm tra hiểu', 'Cluster 5 · quick working with properties · understanding check'),
            prompt: B('Ta có 1/2 = 1 − 1/2, 1/6 = 1/2 − 1/3, 1/12 = 1/3 − 1/4. Tổng 1/2 + 1/6 + 1/12 còn lại phép tính nào?', 'We have 1/2 = 1 − 1/2, 1/6 = 1/2 − 1/3, 1/12 = 1/3 − 1/4. What is left of the sum 1/2 + 1/6 + 1/12?'),
            figure: { svg: figFast, alt: B('Ba phân số 1/2, 1/6 và 1/12 cộng lại, kết quả là dấu hỏi.',
              'The three fractions 1/2, 1/6 and 1/12 added, with a question mark for the result.') },
            options: [
            { text: B('1 − 1/4', '1 − 1/4'), correct: true,
              feedback: B('Đúng. −1/2 gặp +1/2, −1/3 gặp +1/3, nên chỉ còn số đầu và số cuối: 3/4.', 'Right. −1/2 meets +1/2 and −1/3 meets +1/3, so only the first and last are left: 3/4.') },
            { text: B('1 − 1/2', '1 − 1/2'),
              feedback: B('Đó mới là hiệu thứ nhất. Con cộng tiếp hai hiệu còn lại nhé.', 'That is only the first difference. Now add the other two.') },
            { text: B('1/3 − 1/4', '1/3 − 1/4'),
              feedback: B('Đó là hiệu cuối cùng. Số 1 ở hiệu đầu không bị triệt tiêu.', 'That is the last difference. The 1 in the first difference is not cancelled.') }
          ],
            explain: B('1/(n(n + 1)) = 1/n − 1/(n + 1), nên các số ở giữa triệt tiêu.', '1/(n(n + 1)) = 1/n − 1/(n + 1), so the middle numbers cancel.')} }
        ]
      },
      /* ---------- 4. TÓM TẮT ---------- */
      summary: {
        figure: { svg: figSummary, alt: B('Ô trên cùng ghi bốn phép tính, bốn ô xếp bên dưới: cùng mẫu thì cộng tử, khác mẫu thì quy đồng, nhân thì cắt, chia thì lật.',
          'A top box labelled four operations, with four boxes listed below it: same bottom add tops, different bottom recut, multiply cancel, divide flip.') },
        keyPoints: [
          { svg: kp1, alt: B('A trên M cộng B trên M bằng A + B trên M.', 'A over M plus B over M equals A + B over M.'),
            text: B('Cộng, trừ: chỉ tử đổi, mẫu giữ nguyên.', 'Add or subtract: tops change, bottom stays.') },
          { svg: kp2, alt: B('Hai mẫu (x − 7)² và (x − 7)(x + 2); mẫu chung gồm hai khối x − 7 và một khối x + 2.', 'Bottoms (x − 7)² and (x − 7)(x + 2); the common bottom has two blocks x − 7 and one block x + 2.'),
            text: B('Khác mẫu thì quy đồng nhờ nhân tử phụ.', 'Different bottoms: use the extra factor.') },
          { svg: kp3, alt: B('Âm của ngoặc B trừ C bằng −B cộng C.', 'Minus the bracket B minus C equals −B plus C.'),
            text: B('Bỏ ngoặc có dấu trừ: đổi dấu hết.', 'A minus before a bracket flips all.') },
          { svg: kp4, alt: B('Khối C trên D được lật thành D trên C.', 'The block C over D is flipped to D over C.'),
            text: B('Nhân thì cắt, chia thì lật ngược.', 'Multiply by cancelling, divide by flipping.') },
          { svg: kp5, alt: B('Giá trị x = 4 bị gạch chéo vì làm mẫu bằng 0.', 'The value x = 4 is crossed out because it zeroes a bottom.'),
            text: B('Giữ điều kiện xác định của mẫu ban đầu.', 'Keep the condition on the original bottoms.') }
        ],
        links: [
          { lesson: 'm8-fractions-alg', note: B('Rút gọn và điều kiện xác định học ở bài đó chính là bước đầu tiên của mọi phép tính hôm nay.',
            'Simplifying and the defined condition from that lesson are the first step of every operation today.') },
          { lesson: 'm8-factoring', note: B('Phân tích đa thức thành nhân tử giúp đọc ra nhân tử phụ khi quy đồng.',
            'Factoring polynomials is what reveals the extra factor.') },
          { lesson: 'm8-poly-ops', note: B('Nhân hai tử thức chính là phép nhân đa thức đã học.',
            'Multiplying two tops is exactly polynomial multiplication.') }
        ]
      },
      /* ---------- 5. LUYỆN TẬP ---------- */
      practice: { questions: [
        { id: 'p-same-add', type: 'mcq', kind: 'compute', skills: ['compute'],
          notes: notes('Cụm 1 · Cộng, trừ hai phân thức cùng mẫu', 'Cluster 1 · adding and subtracting same-denominator fractions'),
          prompt: B('Tính tổng 2x/(x − 5) + (10 − 2x)/(x − 5), với x ≠ 5.', 'Work out 2x/(x − 5) + (10 − 2x)/(x − 5), for x ≠ 5.'),
          options: [
            { text: B('10/(x − 5)', '10/(x − 5)'), correct: true,
              feedback: B('Tử cộng tử: 2x + 10 − 2x = 10, mẫu giữ nguyên x − 5.', 'Tops add: 2x + 10 − 2x = 10, the bottom stays x − 5.') },
            { text: B('10/(2x − 10)', '10/(2x − 10)'),
              feedback: B('Con cộng cả hai mẫu: (x − 5) + (x − 5) = 2x − 10. Mẫu là cỡ ô, không đổi.', 'You added the bottoms as well: (x − 5) + (x − 5) = 2x − 10. The bottom is the cell size.'),
              gate: { prompt: B('Mẫu của tổng này nên là gì?', 'What should the bottom of this sum be?'), options: [
                { text: B('x − 5, vì hai phân thức đã cùng mẫu', 'x − 5, both fractions already share it'), correct: true },
                { text: B('2x − 10, vì cộng hai mẫu lại', '2x − 10, adding the two bottoms'), feedback: B('Cộng mẫu làm cỡ ô thay đổi, tức là đổi luôn đơn vị đếm.', 'Adding bottoms changes the cell size, so the unit of counting changes.') },
                { text: B('10, vì tử cộng ra 10', '10, since the tops add to 10'), feedback: B('10 là tử, không phải mẫu.', '10 is the top, not the bottom.') }
              ] } },
            { text: B('(4x − 10)/(x − 5)', '(4x − 10)/(x − 5)'),
              feedback: B('Con lấy 2x − (10 − 2x). Dấu giữa hai phân thức là dấu cộng.', 'You computed 2x − (10 − 2x). The sign between them is a plus.') },
            { text: B('10/(x − 5)²', '10/(x − 5)²'),
              feedback: B('Con nhân hai mẫu. Cộng hai phân thức cùng mẫu thì giữ nguyên mẫu.', 'You multiplied the bottoms. When the bottoms match, keep them.') }
          ],
          explain: B('Hai phân thức đã cùng mẫu nên chỉ việc cộng tử: 2x + (10 − 2x) = 10, được 10/(x − 5).',
            'Both fractions share a bottom, so add tops: 2x + (10 − 2x) = 10, giving 10/(x − 5).'),
          variants: [
            { prompt: B('Tính (x + 3)/(2x + 1) + (x − 8)/(2x + 1), với x ≠ −1/2.', 'Work out (x + 3)/(2x + 1) + (x − 8)/(2x + 1), for x ≠ −1/2.'),
              options: [
                { text: B('(2x − 5)/(2x + 1)', '(2x − 5)/(2x + 1)'), correct: true, feedback: B('3 − 8 = −5, x + x = 2x.', '3 − 8 = −5 and x + x = 2x.') },
                { text: B('(2x − 5)/(4x + 2)', '(2x − 5)/(4x + 2)'), feedback: B('Mẫu không cộng; 2(2x + 1) làm đáp số nhỏ đi.', 'Bottoms do not add; 2(2x + 1) shrinks the answer.') },
                { text: B('−5/(2x + 1)', '−5/(2x + 1)'), feedback: B('Con bỏ quên x + x ở tử.', 'You dropped x + x from the top.') }
              ],
              explain: B('Tử là (x + 3) + (x − 8) = 2x − 5, mẫu giữ nguyên 2x + 1.', 'The top is (x + 3) + (x − 8) = 2x − 5; the bottom stays 2x + 1.') },
            { prompt: B('Bảng ô tô màu 3/9 ô và 4/9 ô. Tổng số ô đã tô?', 'A table shows 3/9 cells shaded and 4/9 shaded. Total shaded?'),
              options: [
                { text: B('7/9', '7/9'), correct: true, feedback: B('Cùng cỡ ô nên 3 + 4 = 7 ô chín.', 'Same cell size, so 3 + 4 = 7 cells of nine.') },
                { text: B('7/18', '7/18'), feedback: B('Con cộng hai mẫu 9 + 9 = 18; cỡ ô không đổi.', 'You added 9 + 9 = 18; the cell size does not change.') },
                { text: B('12/9', '12/9'), feedback: B('Con nhân hai tử thay vì cộng.', 'You multiplied the tops instead of adding.') }
              ],
              explain: B('Bảng có chín ô bằng nhau: tô 3 ô rồi tô 4 ô, tất cả 7/9.', 'The table has nine equal cells: 3 shaded then 4 more, so 7/9.') },
            { prompt: B('Hoa viết (3x + 1)/(x − 2) − (x − 5)/(x − 2) = (3x + 1 − x − 5)/(x − 2). Hoa sai ở đâu?',
                'Hoa wrote (3x + 1)/(x − 2) − (x − 5)/(x − 2) = (3x + 1 − x − 5)/(x − 2). Where is the mistake?'),
              options: [
                { text: B('Bỏ ngoặc: phải là 3x + 1 − x + 5', 'Bracket removal: it must be 3x + 1 − x + 5'), correct: true,
                  feedback: B('Dấu trừ trước (x − 5) làm −5 thành +5; tử đúng là 2x + 6.', 'The minus before (x − 5) turns −5 into +5; the top is 2x + 6.') },
                { text: B('Giữ mẫu: mẫu cũng phải trừ (x − 2) − (x − 2)', 'The bottom must also be subtracted: (x − 2) − (x − 2)'),
                  feedback: B('Mẫu vẫn là x − 2; chỉ tử đổi. Lỗi nằm ở chỗ bỏ ngoặc.', 'The bottom stays x − 2; only the top changes. The slip is the bracket.') },
                { text: B('Đặt đề: hai phân thức đâu có cùng mẫu', 'The setup: these two fractions do not share a bottom'),
                  feedback: B('Cả hai đều có mẫu x − 2 nên tính trực tiếp được.', 'Both bottoms are x − 2, so they combine directly.') }
              ],
              explain: B('Tử là 3x + 1 − (x − 5) = 2x + 6, nên hiệu là (2x + 6)/(x − 2) = 2(x + 3)/(x − 2).',
                'The top is 3x + 1 − (x − 5) = 2x + 6, so the difference is (2x + 6)/(x − 2) = 2(x + 3)/(x − 2).') }
          ] },
        { id: 'p-mtc-choose', type: 'mcq', kind: 'explain', skills: ['concept', 'visual'],
          notes: notes('Cụm 2 · Quy đồng rồi cộng, trừ · chọn mẫu chung', 'Cluster 2 · common denominator · choosing the smallest'),
          prompt: B('Mẫu chung gọn nhất của 1/(x² − 9) và 1/(x² + 5x + 6) là gì?', 'What is the smallest common bottom of 1/(x² − 9) and 1/(x² + 5x + 6)?'),
          figure: { svg: figChoose, alt: B('Hai phân thức 1/(x² − 9) và 1/(x² + 5x + 6) chỉ mũi tên xuống ô dấu hỏi tìm mẫu chung.',
            'Two fractions 1/(x² − 9) and 1/(x² + 5x + 6) pointing to a question-mark box for the common bottom.') },
          options: [
            { text: B('(x − 3)(x + 3)(x + 2)', '(x − 3)(x + 3)(x + 2)'), correct: true,
              feedback: B('x² − 9 = (x − 3)(x + 3) và x² + 5x + 6 = (x + 2)(x + 3); lấy mỗi nhân tử một lần.', 'x² − 9 = (x − 3)(x + 3) and x² + 5x + 6 = (x + 2)(x + 3); take each factor once.') },
            { text: B('(x − 3)(x + 3)(x + 2)(x + 3)', '(x − 3)(x + 3)(x + 2)(x + 3)'),
              feedback: B('Con lấy (x + 3) hai lần. Nó chỉ xuất hiện nhiều nhất một lần ở mỗi mẫu.', 'You took (x + 3) twice. It appears at most once in either bottom.') },
            { text: B('(x − 3)(x + 2)', '(x − 3)(x + 2)'),
              feedback: B('Thiếu (x + 3), nên 1/(x² − 9) không đổi về mẫu này được.', 'It misses (x + 3), so 1/(x² − 9) cannot be rewritten over it.') },
            { text: B('(x + 3)', '(x + 3)'),
              feedback: B('Đây là nhân tử chung của hai mẫu, chưa phải mẫu chung.', 'That is the shared factor, not a common bottom.') }
          ],
          explain: B('Phân tích hai mẫu thành nhân tử, rồi lấy mỗi nhân tử với số lần nhiều nhất: ở đây mỗi nhân tử một lần.',
            'Factor both bottoms, then take each factor as many times as it appears most often: once each here.'),
          variants: [
            { prompt: B('Mẫu chung gọn nhất của 3/(x² − 4) và 5/(x² − 2x) là gì?', 'What is the smallest common bottom of 3/(x² − 4) and 5/(x² − 2x)?'),
              options: [
                { text: B('x(x − 2)(x + 2)', 'x(x − 2)(x + 2)'), correct: true, feedback: B('x² − 4 = (x − 2)(x + 2), x² − 2x = x(x − 2).', 'x² − 4 = (x − 2)(x + 2) and x² − 2x = x(x − 2).') },
                { text: B('(x − 2)(x + 2)', '(x − 2)(x + 2)'), feedback: B('Thiếu nhân tử x của mẫu thứ hai.', 'It misses the factor x from the second bottom.') },
                { text: B('x(x − 2)²(x + 2)', 'x(x − 2)²(x + 2)'), feedback: B('(x − 2) bị lấy hai lần dù mỗi mẫu chỉ có một.', '(x − 2) is doubled although each bottom has only one.') }
              ],
              explain: B('Mỗi nhân tử x, x − 2, x + 2 xuất hiện đúng một lần nên mẫu chung là tích ba nhân tử.',
                'Each of x, x − 2, x + 2 appears once, so the common bottom is their product.') }
          ] },
        { id: 'p-diff-add', type: 'mcq', kind: 'compute', skills: ['compute'],
          notes: notes('Cụm 2 · Quy đồng rồi cộng, trừ', 'Cluster 2 · common denominator then add'),
          prompt: B('Tính 2/x + 3/(x + 1), với x ≠ 0 và x ≠ −1.', 'Work out 2/x + 3/(x + 1), for x ≠ 0 and x ≠ −1.'),
          options: [
            { text: B('(5x + 2)/(x(x + 1))', '(5x + 2)/(x(x + 1))'), correct: true,
              feedback: B('Nhân tử phụ là (x + 1) và x: 2(x + 1) + 3x = 5x + 2.', 'Extra factors (x + 1) and x: 2(x + 1) + 3x = 5x + 2.') },
            { text: B('(3x + 2)/(x(x + 1))', '(3x + 2)/(x(x + 1))'),
              feedback: B('Tử đầu phải là 2(x + 1) = 2x + 2; con quên nhân 2 với x.', 'The first top is 2(x + 1) = 2x + 2; you forgot to multiply 2 by x.') },
            { text: B('5/(2x + 1)', '5/(2x + 1)'),
              feedback: B('Con cộng tử với tử và mẫu với mẫu. Mẫu phải nhân nhau.', 'You added tops and bottoms together. The bottoms multiply here.'),
              gate: { prompt: B('Mẫu chung của hai phân thức này là gì?', 'What is the common bottom here?'), options: [
                { text: B('x(x + 1), vì hai mẫu rời nhau', 'x(x + 1), since the two bottoms share nothing'), correct: true },
                { text: B('2x + 1, vì cộng hai mẫu', '2x + 1, adding the bottoms'), feedback: B('Cộng mẫu làm thay đổi cỡ ô đang đếm.', 'Adding bottoms changes the cell size being counted.') },
                { text: B('x + 1, vì mẫu nào to hơn thì lấy', 'x + 1, the bigger bottom wins'), feedback: B('Mẫu chung phải chia hết cho cả x lẫn x + 1.', 'A common bottom must divide by both x and x + 1.') }
              ] } },
            { text: B('(5x + 5)/(x(x + 1))', '(5x + 5)/(x(x + 1))'),
              feedback: B('Con nhân cả 3 với (x + 1), nhưng 3/(x + 1) đã có mẫu ấy rồi.', 'You multiplied the 3 by (x + 1) too, though that top already sits over x + 1.') }
          ],
          explain: B('Mẫu chung x(x + 1). Tử mới là 2(x + 1) + 3·x = 5x + 2, nên tổng là (5x + 2)/(x(x + 1)).',
            'Common bottom x(x + 1). The new top is 2(x + 1) + 3·x = 5x + 2, so the sum is (5x + 2)/(x(x + 1)).'),
          variants: [
            { prompt: B('Tính 1/(x + 2) − 1/x, với x ≠ 0 và x ≠ −2.', 'Work out 1/(x + 2) − 1/x, for x ≠ 0 and x ≠ −2.'),
              options: [
                { text: B('−2/(x(x + 2))', '−2/(x(x + 2))'), correct: true, feedback: B('x − (x + 2) = −2.', 'x − (x + 2) = −2.') },
                { text: B('2/(x(x + 2))', '2/(x(x + 2))'), feedback: B('Con lấy (x + 2) − x; tử phải là x − (x + 2).', 'You did (x + 2) − x; the top must be x − (x + 2).') },
                { text: B('0', '0'), feedback: B('Tử khác 0 nên hiệu khác 0; hai mẫu chưa bằng nhau.', 'The tops differ, so the result is not 0; the bottoms differ too.') }
              ],
              explain: B('Tử là x − (x + 2) = −2 nên kết quả −2/(x(x + 2)).', 'The top is x − (x + 2) = −2, giving −2/(x(x + 2)).') },
            { prompt: B('Biểu đồ cho thấy mỗi giờ tổ A làm 2/x công việc, tổ B làm 3/(x + 1). Tổng ghi dưới dạng nào?',
              'A chart says team A does 2/x of a job per hour and team B does 3/(x + 1). How is the total written?'),
              options: [
                { text: B('(5x + 2)/(x(x + 1))', '(5x + 2)/(x(x + 1))'), correct: true, feedback: B('Cùng quy đồng như trên, chỉ khác ngữ cảnh.', 'Same common bottom as before, a different story.') },
                { text: B('5/(2x + 1)', '5/(2x + 1)'), feedback: B('Không cộng hai mẫu thành 2x + 1.', 'Bottoms never add up to 2x + 1.') },
                { text: B('(5x + 2)/(x + 1)', '(5x + 2)/(x + 1)'), feedback: B('Tử đúng nhưng con bỏ mất nhân tử x ở mẫu.', 'Right top, but the factor x is missing from the bottom.') }
              ],
              explain: B('Hai tốc độ cộng được sau khi quy đồng về mẫu x(x + 1).', 'The two rates add once both are written over x(x + 1).') }
          ] },
        { id: 'p-mtc-sign', type: 'mcq', kind: 'what-if', skills: ['reason', 'compute'],
          notes: notes('Cụm 3 · Dấu trừ và quy tắc dấu ngoặc · phân thức đối', 'Cluster 3 · minus and brackets · opposite fractions'),
          prompt: B('Toàn lấy mẫu chung x(x − 1) cho 5/x + 3/(1 − x). Với phân thức thứ hai, Toàn cần làm gì trước?',
            'Toan picks the common bottom x(x − 1) for 5/x + 3/(1 − x). What must he do to the second fraction first?'),
          options: [
            { text: B('Đổi thành −3/(x − 1)', 'Rewrite as −3/(x − 1)'), correct: true,
              feedback: B('1 − x = −(x − 1), nên 3/(1 − x) = −3/(x − 1).', '1 − x = −(x − 1), so 3/(1 − x) = −3/(x − 1).') },
            { text: B('Nhân hai bên với x − 1', 'Multiply both by x − 1'),
              feedback: B('Làm vậy mẫu thành (1 − x)(x − 1), không ra x(x − 1). Phải đổi dấu trước.', 'That gives (1 − x)(x − 1), not x(x − 1). The sign must go first.') },
            { text: B('Giữ nguyên mẫu 1 − x', 'Keep the bottom 1 − x'),
              feedback: B('Hai mẫu 1 − x và x − 1 đối nhau chứ không bằng nhau; thử x = 3 thì 1 − 3 = −2.', '1 − x and x − 1 are opposites, not equal: at x = 3, 1 − 3 = −2.') }
          ],
          explain: B('Sau khi đổi dấu, nhân tử phụ của phân thức thứ hai là x, nên tổng là (5(x − 1) − 3x)/(x(x − 1)) = (2x − 5)/(x(x − 1)).',
            'After the sign change its extra factor is x, so the sum is (5(x − 1) − 3x)/(x(x − 1)) = (2x − 5)/(x(x − 1)).'),
          hint: B('Hai mẫu đối nhau thì dấu của tử thay đổi thế nào?', 'When two bottoms are opposites, what happens to the top sign?') },
        /* p-bracket: trừ cả một tử hai hạng tử rồi viết tử thành tích để cắt; giữ đáp án 4 */
        { id: 'p-bracket', type: 'mcq', kind: 'predict', skills: ['reason', 'compute'],
          notes: notes('Cụm 3 · Dấu trừ và quy tắc dấu ngoặc · trừ cả tử', 'Cluster 3 · minus signs and brackets · subtracting a whole top'),
          prompt: B('Rút gọn (6x + 1)/(x + 2) − (2x − 7)/(x + 2), với x ≠ −2.', 'Simplify (6x + 1)/(x + 2) − (2x − 7)/(x + 2), for x ≠ −2.'),
          figure: { svg: figBracket, alt: B('Phân thức (6x + 1)/(x + 2) trừ phân thức (2x − 7)/(x + 2), kết quả là dấu hỏi.',
              'The fraction (6x + 1)/(x + 2) minus (2x − 7)/(x + 2), with a question mark for the result.') },
          options: [
            { text: B('4', '4'), correct: true,
              feedback: B('Đúng. Tử là 6x + 1 − 2x + 7 = 4x + 8 = 4(x + 2), cắt x + 2 còn 4.', 'Right. The top is 6x + 1 − 2x + 7 = 4x + 8 = 4(x + 2); cancel x + 2 and 4 is left.') },
            { text: B('(4x − 6)/(x + 2)', '(4x − 6)/(x + 2)'),
              feedback: B('Con đổi dấu 2x nhưng quên đổi dấu −7.', 'You flipped the sign of 2x but forgot −7.'),
              gate: { prompt: B('Bỏ ngoặc trong 6x + 1 − (2x − 7) thì được gì?', 'Remove the bracket in 6x + 1 − (2x − 7). What do you get?'), options: [
                { text: B('6x + 1 − 2x + 7', '6x + 1 − 2x + 7'), correct: true },
                { text: B('6x + 1 − 2x − 7', '6x + 1 − 2x − 7') },
                { text: B('6x + 1 + 2x − 7', '6x + 1 + 2x − 7') }
              ] } },
            { text: B('(8x − 6)/(x + 2)', '(8x − 6)/(x + 2)'),
              feedback: B('Con cộng hai tử. Giữa hai phân thức là dấu trừ.', 'You added the tops. The sign between the fractions is a minus.') },
            { text: B('8', '8'),
              feedback: B('Con cắt từng hạng tử: 4x/x + 8/2. Phải viết tử thành 4(x + 2) rồi mới cắt.', 'You cancelled term by term: 4x/x + 8/2. Write the top as 4(x + 2) first.') }
          ],
          explain: B('6x + 1 − (2x − 7) = 4x + 8 = 4(x + 2), nên phân thức bằng 4 với mọi x ≠ −2.', '6x + 1 − (2x − 7) = 4x + 8 = 4(x + 2), so the value is 4 for every x ≠ −2.'),
          variants: [
            { prompt: B('Rút gọn P = 2/(3x + 1) + [4/(5x − 2) − (4/(5x − 2) + 2/(3x + 1))].',
              'Simplify P = 2/(3x + 1) + [4/(5x − 2) − (4/(5x − 2) + 2/(3x + 1))].'),
              options: [
                { text: B('P = 0', 'P = 0'), correct: true, feedback: B('Mỗi mẫu xuất hiện một lần cộng, một lần trừ.', 'Each bottom is added once and subtracted once.') },
                { text: B('4/(3x + 1)', '4/(3x + 1)'), feedback: B('Con quên đổi dấu trong ngoặc tròn nên 2/(3x + 1) không triệt tiêu.', 'You left the round bracket signs alone, so 2/(3x + 1) never cancelled.') },
                { text: B('4/(5x − 2)', '4/(5x − 2)'), feedback: B('Nhóm 4/(5x − 2) có cả cộng lẫn trừ nên bằng 0.', 'The 4/(5x − 2) pair adds and subtracts, so it is 0.') }
              ],
              explain: B('Dấu trừ lật ngoặc tròn, mỗi phân thức có một lượt cộng và một lượt trừ nên P = 0.',
                'The minus flips the round bracket, so every fraction appears once with + and once with −: P = 0.') }
          ] },
        /* p-div-error: cắt nhân tử khi phép tính còn là phép chia */
        { id: 'p-div-error', type: 'mcq', kind: 'find-error', skills: ['reason', 'concept'],
          notes: notes('Cụm 4 · Nhân và chia phân thức · tìm lỗi cắt trước khi lật', 'Cluster 4 · multiplying and dividing · cancelling before flipping'),
          prompt: B('Minh viết (x + 2)/3 : (x − 1)/(x + 2) = 1/3 : (x − 1)/1 = 1/3 · 1/(x − 1) = 1/(3(x − 1)). Minh sai ở bước nào?', 'Minh writes (x + 2)/3 : (x − 1)/(x + 2) = 1/3 : (x − 1)/1 = 1/3 · 1/(x − 1) = 1/(3(x − 1)). Which step is wrong?'),
          options: [
            { text: B('Bước cắt x + 2', 'Cancelling x + 2'), correct: true,
              feedback: B('Đúng. Khi chia, x + 2 ở mẫu phân thức sau sẽ lên tử, nên hai x + 2 nhân với nhau.', 'Right. In a division, the second x + 2 moves up to the top, so the two x + 2 multiply.') },
            { text: B('Bước lật phân thức', 'Flipping the fraction'),
              feedback: B('Minh lật (x − 1)/1 thành 1/(x − 1) là đúng. Lỗi nằm trước đó.', 'Turning (x − 1)/1 into 1/(x − 1) is right. The slip comes before it.') },
            { text: B('Bước nhân hai tử', 'Multiplying the tops'),
              feedback: B('1 · 1 = 1 là đúng. Con xem lại các bước trước.', '1 · 1 = 1 is right. Check the earlier steps.') }
          ],
          explain: B('Đổi sang nhân trước rồi mới cắt: (x + 2)/3 · (x + 2)/(x − 1) = (x + 2)²/(3(x − 1)).', 'Switch to multiplying first, then cancel: (x + 2)/3 · (x + 2)/(x − 1) = (x + 2)²/(3(x − 1)).')},
        { id: 'p-classify-op', type: 'classify', kind: 'explain', skills: ['concept', 'reason'],
          notes: notes('Cụm 4 · Nhân và chia phân thức · chọn thao tác đầu', 'Cluster 4 · which first move: multiply, divide or add'),
          prompt: B('Mỗi biểu thức nên bắt đầu bằng việc nào?', 'Which first move suits each expression?'),
          buckets: [
            { id: 'cut', label: B('Cắt nhân tử chung', 'Cancel a common factor') },
            { id: 'qd', label: B('Quy đồng mẫu', 'Find a common bottom') },
            { id: 'flip', label: B('Lật phân thức sau dấu chia', 'Flip the divisor') }
          ],
          items: [
            { text: B('5x/(x − 3) · (x − 3)/(10x²)', '5x/(x − 3) · (x − 3)/(10x²)'), bucket: 'cut',
              feedback: B('Đây là tích; cắt x − 3 và 5x được ngay.', 'It is a product; cancel x − 3 and 5x right away.') },
            { text: B('4/x + 1/(x − 2)', '4/x + 1/(x − 2)'), bucket: 'qd',
              feedback: B('Tổng hai phân thức khác mẫu nên phải quy đồng trước.', 'A sum of different bottoms needs a common one first.') },
            { text: B('(x + 2)/3 : (x + 2)/(x − 1)', '(x + 2)/3 : (x + 2)/(x − 1)'), bucket: 'flip',
              feedback: B('Dấu ":" báo hiệu lật phân thức sau nó.', 'The ":" says flip the fraction after it.') },
            { text: B('5/(x − 1) − 2/(x + 1)', '5/(x − 1) − 2/(x + 1)'), bucket: 'qd',
              feedback: B('Hai mẫu khác nhau, hiệu chỉ tính sau khi quy đồng.', 'Two different bottoms: combine only after recutting.') },
            { text: B('(x² − 4)/(x + 2) · 3x', '(x² − 4)/(x + 2) · 3x'), bucket: 'cut',
              feedback: B('x² − 4 = (x − 2)(x + 2), cắt (x + 2) được ngay.', 'x² − 4 = (x − 2)(x + 2), so (x + 2) cancels at once.') },
            { text: B('(x − 1)/4 : x/(x + 3)', '(x − 1)/4 : x/(x + 3)'), bucket: 'flip',
              feedback: B('Chia thì nhân với (x + 3)/x.', 'Dividing means multiplying by (x + 3)/x.') }
          ],
          explain: B('Cộng, trừ khác mẫu mới cần quy đồng; nhân thì cắt; chia thì lật rồi cắt.',
            'Only sums and differences need a common bottom; products cancel, quotients flip then cancel.') },
        /* p-fast: tổng nào vừa tách đúng thành hiệu vừa triệt tiêu hết ở giữa */
        { id: 'p-fast', type: 'mcq', kind: 'explain', skills: ['reason', 'compute'],
          notes: notes('Cụm 5 · Tính nhanh nhờ tính chất · nhận diện dãy triệt tiêu', 'Cluster 5 · quick working · spotting a telescoping sum'),
          prompt: B('Viết mỗi số hạng 1/(a·b) thành 1/a − 1/b. Tổng nào viết đúng được như vậy và triệt tiêu hết các số ở giữa?', 'Write each term 1/(a·b) as 1/a − 1/b. In which sum is this true for every term, with all middle numbers cancelling?'),
          options: [
            { text: B('1/(2·3) + 1/(3·4) + 1/(4·5)', '1/(2·3) + 1/(3·4) + 1/(4·5)'), correct: true,
              feedback: B('Đúng. Tổng còn lại 1/2 − 1/5 = 3/10.', 'Right. The sum leaves 1/2 − 1/5 = 3/10.') },
            { text: B('1/(2·3) + 1/(4·5) + 1/(6·7)', '1/(2·3) + 1/(4·5) + 1/(6·7)'),
              feedback: B('Mỗi số hạng viết được, nhưng −1/3 không gặp +1/3 nên không triệt tiêu.', 'Each term can be written so, but −1/3 never meets +1/3, so nothing cancels.') },
            { text: B('1/(2·3) + 1/(3·5) + 1/(5·8)', '1/(2·3) + 1/(3·5) + 1/(5·8)'),
              feedback: B('1/3 − 1/5 = 2/15, không bằng 1/(3·5) = 1/15. Hai số ở mẫu phải liên tiếp.', '1/3 − 1/5 = 2/15, not 1/(3·5) = 1/15. The two numbers must be consecutive.') }
          ],
          explain: B('Cần hai điều: hai số ở mẫu liên tiếp, và số cuối của mẫu này là số đầu của mẫu sau.', 'Two things are needed: consecutive numbers in each bottom, and each last number starting the next bottom.'),
          variants: [
            { prompt: B('Dùng tính chất của phép nhân, tính nhanh x/y · (x − 1)/(x + 1) · y/x (với x ≠ 0, y ≠ 0, x ≠ −1).',
                'Use the properties of multiplication to work out x/y · (x − 1)/(x + 1) · y/x quickly (for x ≠ 0, y ≠ 0, x ≠ −1).'),
              options: [
                { text: B('(x − 1)/(x + 1)', '(x − 1)/(x + 1)'), correct: true, feedback: B('Đổi chỗ để ghép x/y · y/x = 1 trước, còn lại (x − 1)/(x + 1).', 'Swap the order to pair x/y · y/x = 1 first; (x − 1)/(x + 1) is left.') },
                { text: B('1', '1'), feedback: B('x/y · y/x = 1 đúng, nhưng còn thừa số (x − 1)/(x + 1). Nhân với 1 thì nó giữ nguyên.', 'x/y · y/x = 1 is right, but (x − 1)/(x + 1) is still there. Times 1 it stays the same.') },
                { text: B('−1', '−1'), feedback: B('x − 1 và x + 1 không đối nhau, nên không cắt thành −1 được.', 'x − 1 and x + 1 are not opposites, so they do not cancel to −1.') }
              ],
              explain: B('Giao hoán rồi kết hợp: (x/y · y/x) · (x − 1)/(x + 1) = 1 · (x − 1)/(x + 1) = (x − 1)/(x + 1).',
                'Commute, then group: (x/y · y/x) · (x − 1)/(x + 1) = 1 · (x − 1)/(x + 1) = (x − 1)/(x + 1).') }
          ] }
      ] },
      /* ---------- 6. VẬN DỤNG ---------- */
      apply: {
        intro: B('Trong bài toán thực tế, mỗi đại lượng hay viết dưới dạng một phân thức. Con hãy đọc kỹ xem mẫu thức nói gì rồi mới tính.',
          'Real problems state each quantity as a fraction. Read what each bottom means before computing.'),
        figure: { svg: figBoat, alt: B('Canô đi 12 km xuôi dòng rồi 12 km ngược dòng; khi nước lặng canô chạy 8 km/h, dòng nước chảy x km/h.',
          'A boat goes 12 km downstream then 12 km upstream; its still-water speed is 8 km/h and the current is x km/h.') },
        questions: [
          { id: 'a-boat', type: 'mcq', kind: 'real-world', skills: ['apply', 'reason'],
            notes: notes('Cụm 2 · Quy đồng rồi cộng, trừ · bài toán dòng nước',
              'Cluster 2 · common bottom · river problem'),
            prompt: B('Canô chạy 12 km xuôi dòng rồi 12 km ngược dòng về chỗ cũ. Vận tốc canô khi nước lặng là 8 km/h, vận tốc dòng nước là x km/h với 0 < x < 8. Phân thức nào là tổng thời gian?',
              'A boat runs 12 km downstream then 12 km back upstream. Its still-water speed is 8 km/h and the current is x km/h, with 0 < x < 8. Which expression gives the total time?'),
            options: [
              { text: B('12/(8 + x) + 12/(8 − x)', '12/(8 + x) + 12/(8 − x)'), correct: true,
                feedback: B('Thời gian mỗi chặng = quãng đường : vận tốc; xuôi thì cộng x, ngược thì trừ x.', 'Each leg is distance : speed; add x going down, subtract x going back.') },
              { text: B('12/(8 + x) + 12/(8 + x)', '12/(8 + x) + 12/(8 + x)'),
                feedback: B('Ngược dòng thì nước cản lại nên vận tốc chỉ còn 8 − x.', 'Upstream the current slows the boat to 8 − x.') },
              { text: B('24/8', '24/8'),
                feedback: B('Con gộp 24 km rồi chia cho 8 km/h; hai chặng có vận tốc khác nhau.', 'You merged 24 km and divided by 8; the two legs have different speeds.') },
              { text: B('12/(8 − x) − 12/(8 + x)', '12/(8 − x) − 12/(8 + x)'),
                feedback: B('Tổng thời gian thì cộng hai chặng, không trừ.', 'Total time adds the two legs, it does not subtract them.') }
            ],
            explain: B('Quy đồng về mẫu (8 + x)(8 − x) = 64 − x² thì tổng viết gọn thành 192/(64 − x²).',
              'Over the bottom (8 + x)(8 − x) = 64 − x² the total shortens to 192/(64 − x²).'),
            variants: [
              { prompt: B('Tại x = 4 km/h, tổng thời gian hai chặng là bao nhiêu?', 'At x = 4 km/h, how long is the whole trip?'),
                options: [
                  { text: B('4 giờ', '4 hours'), correct: true, feedback: B('12/12 + 12/4 = 1 + 3 = 4.', '12/12 + 12/4 = 1 + 3 = 4.') },
                  { text: B('3 giờ', '3 hours'), feedback: B('Con lấy 12/8 + 12/8, tức là bỏ qua dòng nước.', 'You used 12/8 + 12/8, ignoring the current.') },
                  { text: B('2 giờ', '2 hours'), feedback: B('Con lấy 12/12 + 12/12, tức là cả hai chặng đều xuôi.', 'You used 12/12 + 12/12, i.e. both legs downstream.') }
                ],
                explain: B('Xuôi 12/12 = 1 giờ, ngược 12/4 = 3 giờ, tổng 4 giờ.', 'Downstream 12/12 = 1 h, upstream 12/4 = 3 h, total 4 h.') }
            ] },
          { id: 'a-mult-poly', type: 'mcq', kind: 'connect', skills: ['compute', 'concept'],
            notes: notes('Cụm 4 · Nhân và chia phân thức · nối phép nhân đa thức',
              'Cluster 4 · multiplying fractions · links to polynomial products'),
            prompt: B('Nhân (2x − 1)/(x + 3) với (x − 1)/(2x) thì tử của tích là đa thức nào?',
              'Multiplying (2x − 1)/(x + 3) by (x − 1)/(2x), which polynomial is the top of the product?'),
            figure: {
              svg: figMultPoly,
              alt: B('Các thẻ nhân tử (2x − 1) nhân (x − 1) ở trên gạch phân thức, (x + 3) nhân 2x ở dưới.', 'Factor tiles (2x − 1) times (x − 1) above the bar and (x + 3) times 2x below.')
            },
            options: [
              { text: B('2x² − 3x + 1', '2x² − 3x + 1'), correct: true,
                feedback: B('(2x − 1)(x − 1) = 2x² − 2x − x + 1.', '(2x − 1)(x − 1) = 2x² − 2x − x + 1.') },
              { text: B('2x² − 3x − 1', '2x² − 3x − 1'),
                feedback: B('(−1)·(−1) = +1, dấu hằng số bị con đổi sai.', '(−1)·(−1) = +1, the constant sign is wrong.') },
              { text: B('2x² + x − 1', '2x² + x − 1'),
                feedback: B('Đó là tích (2x − 1)(x + 1); đề bài nhân với x − 1.', 'That is (2x − 1)(x + 1); the question multiplies by x − 1.') }
            ],
            explain: B('Tử nhân tử theo phép nhân đa thức lớp 8; mẫu là (x + 3)·2x, không rút gọn thêm được.',
              'Tops multiply by the polynomial rule; the bottom is (x + 3)·2x and nothing cancels further.') },
          { id: 'a-domain', type: 'mcq', kind: 'connect', skills: ['concept', 'reason'],
            notes: notes('Cụm 3 · Dấu và ngoặc, nối điều kiện xác định',
              'Cluster 3 · brackets and the defined condition link'),
            prompt: B('Lan rút gọn (x² − 6x + 9)/(9 − x²) + 2x/(x + 3) và viết: “Bằng 1 với mọi x ≠ −3.” Lan còn thiếu điều kiện nào?', 'Lan simplifies (x² − 6x + 9)/(9 − x²) + 2x/(x + 3) and writes: “It is 1 for every x ≠ −3.” Which condition is missing?'),
            options: [
            { text: B('x ≠ 3', 'x ≠ 3'), correct: true,
              feedback: B('Đúng. Tại x = 3, mẫu 9 − x² bằng 0 nên biểu thức ban đầu không xác định.', 'Right. At x = 3 the bottom 9 − x² is 0, so the original expression is undefined.') },
            { text: B('Không thiếu', 'None'),
              feedback: B('Kết quả 1 không còn mẫu, nhưng điều kiện phải lấy theo biểu thức ban đầu.', 'The result 1 has no bottom left, but the condition comes from the original expression.'),
              gate: { prompt: B('Tại x = 3, mẫu 9 − x² bằng bao nhiêu?', 'What is the bottom 9 − x² at x = 3?'), options: [
                { text: B('0', '0'), correct: true },
                { text: B('3', '3') },
                { text: B('18', '18') }
              ] } },
            { text: B('x ≠ 9', 'x ≠ 9'),
              feedback: B('Tại x = 9, mẫu 9 − x² = −72 khác 0. Con tìm x để x² = 9.', 'At x = 9 the bottom is 9 − x² = −72, not 0. Find x with x² = 9.') }
          ],
            explain: B('9 − x² = (3 − x)(3 + x) nên x ≠ 3 và x ≠ −3. Với các x này, tổng là (3 − x)/(x + 3) + 2x/(x + 3) = 1.', '9 − x² = (3 − x)(3 + x), so x ≠ 3 and x ≠ −3. For these x the sum is (3 − x)/(x + 3) + 2x/(x + 3) = 1.')},
          /* đổi ý a-bracket-order: sắp xếp 4 bước rút gọn biểu thức có đổi dấu mẫu và phép chia; đề định rõ làm xong ngoặc trước nên thứ tự là duy nhất */
          { id: 'a-bracket-order', type: 'order', kind: 'explain', skills: ['reason'],
            notes: notes('Cụm 3 · Dấu trừ và quy tắc dấu ngoặc · thứ tự bước phối hợp', 'Cluster 3 · minus and brackets · ordering combined steps'),
            prompt: B('Làm xong ngoặc vuông rồi mới đổi phép chia. Xếp bốn bước rút gọn Q = [2/(x − 1) + 7/(1 − x)] : 1/(x² − 1), với x ≠ ±1.', 'Finish the square bracket before changing the division. Order the four steps that simplify Q = [2/(x − 1) + 7/(1 − x)] : 1/(x² − 1), for x ≠ ±1.'),
            items: [
              { text: B('Đổi mẫu 1 − x thành −(x − 1) để hai phân thức trong ngoặc cùng mẫu', 'Rewrite 1 − x as −(x − 1) so both bracket fractions share a bottom') },
              { text: B('Cộng hai tử cùng mẫu: (2 − 7)/(x − 1) = −5/(x − 1)', 'Add tops over the shared bottom: (2 − 7)/(x − 1) = −5/(x − 1)') },
              { text: B('Đổi phép chia thành nhân với nghịch đảo (x² − 1)/1', 'Switch division to multiplying by the reciprocal (x² − 1)/1') },
              { text: B('Phân tích x² − 1 = (x − 1)(x + 1) rồi cắt (x − 1), còn −5(x + 1)', 'Factor x² − 1 = (x − 1)(x + 1) and cancel (x − 1), leaving −5(x + 1)') }
            ],
            wrongFeedback: B('Tính xong ngoặc vuông trước (đổi dấu mẫu rồi cộng hai tử), sau đó mới lật phân thức chia và rút gọn.', 'Finish the square bracket first (flip the opposite bottom, then add the tops), then flip the divisor and cancel.'),
            explain: B('Trong ngoặc được −5/(x − 1); nhân với (x − 1)(x + 1) rồi cắt x − 1, còn −5(x + 1).', 'The bracket gives −5/(x − 1); multiply by (x − 1)(x + 1) and cancel x − 1, which leaves −5(x + 1).')},
          { id: 'a-value', type: 'numeric', kind: 'compute', skills: ['compute', 'apply'],
            notes: notes('Cụm 5 · Tính nhanh nhờ tính chất · rút gọn rồi tính',
              'Cluster 5 · quick working · simplify then evaluate'),
            prompt: B('Rút gọn (x² − 8x + 16)/(16 − x²) + (3x + 12)/(x + 4) rồi tính tại x = 12. Nhập kết quả.',
              'Simplify (x² − 8x + 16)/(16 − x²) + (3x + 12)/(x + 4) and evaluate at x = 12. Enter the value.'),
            answer: 2.5, tolerance: 0.01,
            wrongFeedback: B('Rút gọn phân thức đầu trước, rồi cộng hai tử cùng mẫu x + 4 và thay x = 12.', 'Simplify the first fraction, add the tops over x + 4, then put x = 12.'),
            commonErrors: [
              { value: 6, feedback: B('Con cắt từng hạng tử: 2x/x + 16/4. Chỉ được cắt nhân tử chung của cả tử.', 'You cancelled term by term: 2x/x + 16/4. Only a whole-top factor may be cancelled.') },
              { value: 3, feedback: B('Con mới tính phân thức thứ hai, bỏ sót phân thức đầu.', 'You took only the second fraction and dropped the first.') }
            ],
            explain: B('(x² − 8x + 16)/(16 − x²) = (4 − x)/(x + 4) nên tổng là (2x + 16)/(x + 4); x = 12 cho 40/16 = 2,5.',
              '(x² − 8x + 16)/(16 − x²) = (4 − x)/(x + 4), so the sum is (2x + 16)/(x + 4), and x = 12 gives 40/16 = 2.5.') }
        ]
      },
      /* ---------- 7. ÔN ---------- */
      review: { cards: [
        { id: 'rule-same', front: B('Cộng hai phân thức cùng mẫu: làm gì?', 'Adding two same-bottom fractions: what happens?'),
          back: B('Cộng hoặc trừ tử với nhau, giữ nguyên mẫu. Mẫu là cỡ ô nên không đổi.', 'Add or subtract the tops and keep the bottom, because the bottom is the cell size.') },
        { id: 'rule-mtc', front: B('Tìm mẫu chung gọn nhất bằng cách nào?', 'How is the smallest common bottom found?'),
          back: B('Phân tích mỗi mẫu thành nhân tử, lấy mỗi nhân tử với số lần nhiều nhất rồi nhân lại.', 'Factor each bottom, take every factor the most often it appears, then multiply.') },
        { id: 'rule-opposite', front: B('Hai mẫu đối nhau, ví dụ 1 − x và x − 1: xử lí sao?', 'Two opposite bottoms such as 1 − x and x − 1: what now?'),
          back: B('Đổi 3/(1 − x) = −3/(x − 1): dồn dấu trừ lên tử rồi mới quy đồng.', 'Write 3/(1 − x) = −3/(x − 1): move the minus to the top, then find a common bottom.') },
        { id: 'rule-bracket', front: B('Khi bỏ ngoặc chứa phân thức có dấu trừ đứng trước, dấu thay đổi ra sao?', 'When dropping a bracket of fractions after a minus, how do signs change?'),
          back: B('Mọi phân thức bên trong ngoặc đều đổi dấu cộng thành trừ và ngược lại.', 'Every fraction inside the bracket switches plus to minus and minus to plus.') },
        { id: 'rule-div', front: B('Chia hai phân thức?', 'Dividing two fractions?'),
          back: B('Nhân phân thức thứ nhất với nghịch đảo của phân thức thứ hai, với điều kiện phân thức chia khác 0.', 'Multiply the first by the reciprocal of the second, when the divisor is nonzero.') },
        { id: 'myth-add-den', front: B('Vì sao 1/2 + 1/2 không bằng 2/4?', 'Why is 1/2 + 1/2 not 2/4?'),
          back: B('Cộng mẫu làm cỡ ô thay đổi. Giữ nguyên cỡ: 1/2 + 1/2 = 2/2 = 1.', 'Adding bottoms changes the cell size. Keep it: 1/2 + 1/2 = 2/2 = 1.') },
        { id: 'connect-domain', front: B('Rút gọn xong có được bỏ điều kiện xác định không?', 'After cancelling, can the condition be dropped?'),
          back: B('Không. Điều kiện lấy theo mẫu của biểu thức ban đầu, trước khi rút gọn.', 'No. The condition comes from the original bottoms, before cancelling.') },
        { id: 'connect-factoring', front: B('Vì sao phải phân tích thành nhân tử trước khi nhân, chia?', 'Why factor before multiplying or dividing?'),
          back: B('Cắt chỉ được thực hiện trên nhân tử; tổng như 3x + 2 thì chưa cắt được gì.', 'Cancelling works on factors only; a sum like 3x + 2 cannot be cancelled.') }
      ] }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
