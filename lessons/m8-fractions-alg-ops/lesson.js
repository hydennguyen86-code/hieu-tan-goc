/* [Qoder-dot11] m8-fractions-alg-ops — Cộng, trừ, nhân, chia phân thức đại số (Toán 8 KNTT, Chương VI Bài 23-24).
 * Toàn bộ câu hỏi, số liệu và hình tự soạn. SGK chỉ dùng để bám phạm vi, thứ tự, thuật ngữ và kiểu dữ liệu thực tế;
 * trang in được ghi trong notes (trang in = trang PDF - 1): Bài 23 = tr. 15-19 (PDF 16-20), Bài 24 = tr. 20-24 (PDF 21-25).
 * Năm cụm kỹ năng kiểu IXL, mỗi câu có q.skills + notes ghi tên cụm:
 *   K1 Cộng, trừ hai phân thức cùng mẫu          | K2 Quy đồng rồi cộng, trừ        | K3 Dấu trừ và quy tắc dấu ngoặc
 *   K4 Nhân và chia hai phân thức                | K5 Tính nhanh nhờ tính chất
 * Cơ chế dùng sẵn: q.skills (mọi câu), q.variants (6 câu), o.gate tự soạn (4 câu), ctx.done trong widget khám phá.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, T = S.t, card = S.card, ARROW = S.arrow;
  var INK = '#1e293b', BLUE = '#2563eb', ORANGE = '#ea580c', GREEN = '#15803d',
    RED = '#dc2626', MUTED = '#64748b', PURPLE = '#7c3aed';

  /* ---------- helpers vẽ ---------- */
  function ln(x1, y1, x2, y2, color, w, dash) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + (w || 3) +
      '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
  }
  function L(x, y, s, color, size, anchor) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 18) +
      '" font-weight="800" fill="' + (color || INK) + '" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' + s + '</text>';
  }
  function box(x, y, w, h, fill, stroke, dash) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + fill + '" stroke="' + (stroke || 'none') +
      '" stroke-width="2.5"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
  }
  /** Phân thức: tử trên vạch, mẫu dưới vạch. Công thức một dòng nên dùng chung cho vi lẫn en. */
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
  /** Khối nhân tử căn giữa tại cx; trả về chuỗi svg. */
  function chip(cx, cy, txt, o) {
    o = o || {};
    var size = o.size || 18, w = txt.length * size * 0.56 + 14;
    return '<rect x="' + (cx - w / 2).toFixed(1) + '" y="' + (cy - size * 1.05).toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + (size * 1.8) +
      '" rx="8" fill="' + (o.fill || '#e0f2fe') + '" stroke="' + (o.edge || BLUE) + '" stroke-width="2"' + (o.dash ? ' stroke-dasharray="5 4"' : '') + '/>' +
      '<text x="' + cx + '" y="' + (cy + size * 0.35).toFixed(1) + '" text-anchor="middle" font-size="' + size + '" font-weight="800" fill="' + (o.ink || '#0c4a6e') + '">' + txt + '</text>';
  }
  function badge(cx, cy, ok) {
    var col = ok ? GREEN : RED;
    return '<circle cx="' + cx + '" cy="' + cy + '" r="13" fill="' + (ok ? '#dcfce7' : '#fee2e2') + '" stroke="' + col + '" stroke-width="2"/>' +
      (ok ? '<path d="M' + (cx - 6) + ' ' + cy + 'l4 5 7 -9" fill="none" stroke="' + col + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'
        : '<path d="M' + (cx - 5) + ' ' + (cy - 5) + 'l10 10M' + (cx + 5) + ' ' + (cy - 5) + 'l-10 10" fill="none" stroke="' + col + '" stroke-width="3" stroke-linecap="round"/>');
  }

  /* ---------- bước 1: mở đầu ---------- */
  var figHook = card(
    box(118, 26, 270, 96, '#ffffff', MUTED, '6 5') +
    frac(45, 74, 'x', 'x + 1', { fill: BLUE }) +
    L(100, 82, '−', INK, 24) +
    frac(160, 74, '1', 'x − 1', { fill: ORANGE }) + L(205, 82, '+', INK, 20) +
    frac(250, 74, 'x', 'x + 1', { fill: BLUE }) + L(296, 82, '−', INK, 20) +
    frac(345, 74, '1', 'x − 1', { fill: ORANGE }) +
    ln(136, 40, 184, 108, RED, 2.5) + ln(321, 40, 369, 108, RED, 2.5) +
    T(200, 146, 'hai ô giống nhau, một cộng một trừ', 'same fraction added then subtracted', { size: 18, weight: 700, fill: RED }) +
    L(200, 196, 'P = x/(x + 1) − x/(x + 1) = ?', PURPLE, 18),
    214);

  /* ---------- bước 3: chuỗi suy luận ---------- */
  /* K1: cùng mẫu thì đếm tử */
  var c1a = card(bar(90, 26, 250, 30, 7, 2, '#bfdbfe', BLUE) + L(78, 47, '2/7', BLUE, 18, 'end') +
    bar(90, 74, 250, 30, 7, 3, '#fed7aa', ORANGE) + L(78, 95, '3/7', ORANGE, 18, 'end') +
    bar(90, 122, 250, 30, 7, 5, '#bbf7d0', GREEN) + L(78, 143, '5/7', GREEN, 18, 'end') +
    T(200, 180, 'cùng cỡ ô nên đếm ô được', 'same cell size, so cells count', { size: 18, weight: 700, fill: MUTED }), 205);
  var c1b = card(
    frac(70, 96, '2x', 'x − 5', { fill: BLUE }) + L(126, 104, '+', INK, 22) +
    frac(200, 96, '10 − 2x', 'x − 5', { fill: ORANGE }) + L(268, 104, '=', INK, 22) +
    frac(335, 96, '10', 'x − 5', { fill: GREEN }) +
    T(200, 160, 'cộng tử, giữ nguyên mẫu', 'add the tops, keep the bottom', { size: 18, weight: 700, fill: MUTED }), 185);
  var c1c = card(
    frac(65, 84, '4x + 8', 'x + 2', { fill: BLUE }) + L(132, 92, '=', INK, 22) +
    frac(215, 84, '4(x + 2)', 'x + 2', { fill: ORANGE }) + L(296, 92, '=', INK, 22) +
    L(345, 96, '4', GREEN, 28) +
    ln(212, 92, 246, 66, RED, 2.5) + ln(192, 112, 238, 92, RED, 2.5) +
    T(200, 158, 'mẫu và tử có nhân tử chung thì cắt', 'cancel the shared factor', { size: 18, weight: 700, fill: MUTED }), 182);

  /* K2: khác mẫu thì phải cắt lại ô */
  var c2a = card(bar(90, 26, 250, 30, 2, 1, '#bfdbfe', BLUE) + L(78, 47, '1/2', BLUE, 18, 'end') +
    bar(90, 78, 250, 30, 3, 1, '#fed7aa', ORANGE) + L(78, 99, '1/3', ORANGE, 18, 'end') +
    L(368, 70, '≠', RED, 26) +
    T(200, 142, 'ô khác cỡ: chưa cộng ô được', 'different cell sizes: cannot count yet', { size: 18, weight: 700, fill: RED }), 165);
  var c2b = card(bar(90, 24, 250, 30, 6, 3, '#bfdbfe', BLUE) + L(78, 45, '3/6', BLUE, 18, 'end') +
    bar(90, 70, 250, 30, 6, 2, '#fed7aa', ORANGE) + L(78, 91, '2/6', ORANGE, 18, 'end') +
    bar(90, 116, 250, 30, 6, 5, '#bbf7d0', GREEN) + L(78, 137, '5/6', GREEN, 18, 'end') +
    T(200, 178, 'cắt cả hai thanh thành 6 ô', 'recut both bars into six cells', { size: 18, weight: 700, fill: MUTED }), 200);
  var c2c = card(
    frac(62, 62, '5', 'x² − 4', { fill: BLUE }) + ARROW(108, 62, 168, 62, MUTED, 4) +
    frac(230, 62, '5', '(x − 2)(x + 2)', { fill: BLUE, size: 18 }) +
    L(300, 30, '× 1', GREEN, 18) +
    frac(62, 148, '3', 'x − 2', { fill: ORANGE }) + ARROW(108, 148, 168, 148, MUTED, 4) +
    frac(230, 148, '3(x + 2)', '(x − 2)(x + 2)', { fill: ORANGE, size: 18 }) +
    L(320, 116, '× (x + 2)', RED, 18) +
    T(200, 208, 'nhân tử phụ là (x + 2)', 'the extra factor is (x + 2)', { size: 18, weight: 700, fill: MUTED }), 232);

  /* K4: nhân và chia */
  var c3a = card(
    frac(70, 84, 'A', 'B', { fill: INK }) + L(122, 92, '·', INK, 24) +
    frac(185, 84, 'C', 'D', { fill: INK }) + L(248, 92, '=', INK, 22) +
    frac(330, 84, 'AC', 'BD', { fill: GREEN }) +
    T(200, 152, 'tử nhân tử, mẫu nhân mẫu', 'top times top, bottom times bottom', { size: 18, weight: 700, fill: MUTED }), 176);
  var c3b = card(
    frac(70, 88, '3x', 'x + 2', { fill: BLUE }) + L(128, 96, '·', INK, 24) +
    frac(205, 88, 'x + 2', '6x²', { fill: ORANGE }) + L(276, 96, '=', INK, 22) +
    frac(340, 88, '1', '2x', { fill: GREEN }) +
    ln(48, 116, 92, 96, RED, 2.5) + ln(182, 86, 228, 66, RED, 2.5) +
    T(200, 156, 'cắt nhân tử chung trước khi nhân', 'cancel the shared factor first', { size: 18, weight: 700, fill: MUTED }), 180);
  var c3c = card(
    frac(96, 62, 'A', 'B', { fill: INK }) + L(152, 70, ':', INK, 22) +
    frac(220, 62, 'C', 'D', { fill: ORANGE }) + L(338, 66, 'C/D ≠ 0', RED, 18) +
    L(60, 152, '=', MUTED, 22) +
    frac(126, 144, 'A', 'B', { fill: INK }) + L(182, 152, '·', INK, 24) +
    frac(250, 144, 'D', 'C', { fill: GREEN }) +
    ARROW(222, 96, 248, 118, GREEN, 3.5) +
    T(196, 198, 'phân thức nghịch đảo', 'the reciprocal', { size: 18, weight: 700, fill: GREEN }), 224);

  /* K3: dấu và ngoặc */
  var c4a = card(
    frac(58, 62, '1', 'x', { fill: BLUE }) + L(96, 70, '+', INK, 20) +
    frac(138, 62, '1', 'y', { fill: ORANGE }) + L(182, 70, '−', INK, 20) +
    frac(228, 62, '1', 'x', { fill: BLUE }) + L(282, 70, '=', INK, 22) +
    L(340, 74, '1/y', GREEN, 20) +
    '<path d="M150 100 C 170 132 210 132 228 106" fill="none" stroke="' + PURPLE + '" stroke-width="3" stroke-dasharray="6 5"/>' +
    T(190, 152, 'đổi chỗ kèm theo dấu', 'move a term with its sign', { size: 18, weight: 700, fill: PURPLE }), 176);
  var c4b = card(
    L(200, 62, '− ( B − C )  =  −B + C', INK, 20) +
    ARROW(112, 78, 160, 96, RED, 4) + ARROW(112, 78, 232, 96, RED, 4) +
    T(200, 124, 'cả hai hạng tử đều đổi dấu', 'every term inside changes sign', { size: 18, weight: 700, fill: RED }) +
    L(200, 176, '+ ( B − C )  =  B − C', MUTED, 18), 196);

  /* ---------- hình cho các câu kiểm tra ---------- */
  var figSame = card(
    bar(90, 24, 250, 30, 7, 2, '#bfdbfe', BLUE) + L(78, 45, '2/7', BLUE, 18, 'end') +
    bar(90, 68, 250, 30, 7, 3, '#fed7aa', ORANGE) + L(78, 89, '3/7', ORANGE, 18, 'end') +
    ln(90, 112, 90, 122, GREEN, 3) + ln(90, 122, 340, 122, GREEN, 3) + ln(340, 112, 340, 122, GREEN, 3) +
    T(215, 148, 'bảy ô bằng nhau, không đổi', 'seven equal cells, unchanged', { size: 18, weight: 800, fill: GREEN }), 172);
  var figMtc = card(
    L(64, 84, 'x² − 4', BLUE, 18, 'end') + chip(158, 78, '(x − 2)') + chip(250, 78, '(x + 2)') +
    L(64, 150, 'x − 2', ORANGE, 18, 'end') + chip(158, 144, '(x − 2)', { fill: '#ffedd5', edge: ORANGE, ink: '#7c2d12' }) +
    badge(250, 144, true) +
    T(200, 186, 'nhân tử của mẫu sau đã có ở mẫu trước', 'the second denominator is already inside the first', { size: 18, weight: 700, fill: MUTED }), 210);
  var figMult = card(
    frac(78, 74, 'A', 'B', { fill: INK }) + L(130, 82, ':', INK, 24) +
    frac(196, 74, 'C', 'D', { fill: ORANGE }) + L(252, 82, '=', INK, 22) +
    frac(320, 74, '?', '?', { fill: PURPLE }) +
    '<path d="M212 108 C 250 140 300 140 322 112" fill="none" stroke="' + PURPLE + '" stroke-width="3" stroke-dasharray="6 5"/>' +
    T(200, 168, 'phân thức nào bị lật ngược?', 'which fraction gets flipped?', { size: 18, weight: 700, fill: PURPLE }), 192);
  var figFast = card(
    frac(56, 66, '1', '1·2', { fill: BLUE, size: 18 }) + L(94, 74, '+', INK, 20) +
    frac(140, 66, '1', '2·3', { fill: BLUE, size: 18 }) + L(182, 74, '+', INK, 20) +
    frac(228, 66, '1', '3·4', { fill: BLUE, size: 18 }) + L(280, 74, '=', INK, 22) +
    L(330, 80, '3/4', GREEN, 22) +
    T(200, 126, 'mỗi số hạng viết thành một hiệu', 'each term becomes a difference', { size: 18, weight: 700, fill: MUTED }) +
    L(200, 172, '= 1 − 1/4 = 3/4', GREEN, 19), 196);
  var figChoose = card(
    chip(150, 70, '(x − 3)', { fill: '#ffedd5', edge: ORANGE, ink: '#7c2d12' }) + chip(240, 70, '(x + 3)', { fill: '#ffedd5', edge: ORANGE, ink: '#7c2d12' }) +
    L(200, 30, 'x² − 9', ORANGE, 18) +
    chip(150, 160, '(x + 2)', { fill: '#e0f2fe', edge: BLUE, ink: '#0c4a6e' }) + chip(240, 160, '(x + 3)', { fill: '#e0f2fe', edge: BLUE, ink: '#0c4a6e' }) +
    L(200, 120, 'x² + 5x + 6', BLUE, 18) +
    T(200, 208, 'mẫu chung gọn nhất?', 'smallest common denominator?', { size: 18, weight: 700, fill: MUTED }), 232);
  var figBoat = card(
    box(92, 22, 296, 58, '#e0f2fe', BLUE) + T(240, 48, 'xuôi dòng, vận tốc 8 + x', 'downstream, speed 8 + x', { size: 18, weight: 800, fill: '#0c4a6e' }) +
    box(92, 96, 296, 58, '#dbeafe', ORANGE) + T(240, 122, 'ngược dòng, vận tốc 8 − x', 'upstream, speed 8 − x', { size: 18, weight: 800, fill: '#7c2d12' }) +
    L(84, 57, '12 km', BLUE, 18, 'end') + L(84, 131, '12 km', ORANGE, 18, 'end') +
    ln(20, 168, 388, 168, MUTED, 2, '6 5') +
    T(200, 196, 'tổng thời gian hai chặng = ?', 'total time for both legs = ?', { size: 18, weight: 700, fill: MUTED }), 224);
  var figBracket = card(
    L(200, 56, 'A − [ B − ( B + C ) ]', INK, 19) +
    L(200, 116, '= A − B + B + C', BLUE, 19) +
    L(200, 172, '= A + C', GREEN, 22) +
    ARROW(150, 66, 186, 96, RED, 4) + ARROW(150, 66, 250, 96, RED, 4), 192);

  /* ---------- tóm tắt ---------- */
  var figSummary = card(
    box(100, 10, 200, 50, '#ede9fe', PURPLE) + T(200, 32, 'bốn phép tính', 'four operations', { size: 18, weight: 800, fill: PURPLE }) +
    ln(200, 60, 200, 70, MUTED, 2.5) + ln(24, 70, 24, 271, MUTED, 2.5) + ln(24, 70, 200, 70, MUTED, 2.5) +
    ln(24, 103, 40, 103, MUTED, 2.5) + ln(24, 159, 40, 159, MUTED, 2.5) + ln(24, 215, 40, 215, MUTED, 2.5) + ln(24, 271, 40, 271, MUTED, 2.5) +
    box(40, 80, 348, 46, '#ffffff', BLUE) + T(214, 100, 'cùng mẫu → cộng tử', 'same bottom → add tops', { size: 18, weight: 700, fill: BLUE }) +
    box(40, 136, 348, 46, '#ffffff', ORANGE) + T(214, 156, 'khác mẫu → quy đồng', 'different → common bottom', { size: 18, weight: 700, fill: ORANGE }) +
    box(40, 192, 348, 46, '#ffffff', GREEN) + T(214, 212, 'nhân → cắt trước', 'multiply → cancel first', { size: 18, weight: 700, fill: GREEN }) +
    box(40, 248, 348, 46, '#ffffff', RED) + T(214, 268, 'chia → lật ngược', 'divide → flip', { size: 18, weight: 700, fill: RED }), 306);
  var kp1 = card(frac(120, 56, 'A', 'M', { fill: INK }) + L(168, 62, '+', INK, 20) + frac(222, 56, 'B', 'M', { fill: INK }) +
    L(272, 62, '=', INK, 20) + frac(340, 56, 'A + B', 'M', { fill: GREEN }), 122);
  var kp2 = card(chip(104, 56, '(x − 2)', { fill: '#ffedd5', edge: ORANGE, ink: '#7c2d12' }) + chip(200, 56, '(x + 2)', { fill: '#ffedd5', edge: ORANGE, ink: '#7c2d12' }) +
    chip(296, 56, '(x + 3)', { fill: '#fee2e2', edge: RED, ink: '#7f1d1d', dash: true }) +
    T(200, 102, 'lấy đủ mỗi nhân tử một lần', 'each factor once', { size: 18, weight: 700, fill: MUTED }), 132);
  var kp3 = card(L(200, 52, '− ( B − C )', INK, 20) + L(200, 100, '= −B + C', RED, 20), 122);
  var kp4 = card(frac(110, 60, 'C', 'D', { fill: ORANGE }) +
    '<path d="M132 88 C 165 112 215 112 240 86" fill="none" stroke="' + GREEN + '" stroke-width="3" stroke-dasharray="6 5"/>' +
    frac(272, 60, 'D', 'C', { fill: GREEN }), 122);
  var kp5 = card(L(200, 50, 'x = 4', INK, 20) + ln(176, 60, 224, 28, RED, 3) +
    T(200, 96, 'mẫu cũ vẫn phải khác 0', 'old bottom stays nonzero', { size: 18, weight: 700, fill: RED }), 128);

  var B = function (vi, en) { return { vi: vi, en: en }; };
  var notes = function (vi, en) { return { vi: vi, en: en }; };

  root.KL.registerLesson({
    id: 'm8-fractions-alg-ops',
    version: 4,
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
        scenario: B('Vuông nhìn biểu thức P rồi nói: "Không cần tính, P bằng 0." Trong ngoặc vuông có hai phân thức giống hệt nhau, một cộng một trừ.',
          'Vuong looks at P and says: "No calculation needed, P is 0." Inside the square bracket two fractions look exactly alike, one added and one subtracted.'),
        figure: { svg: figHook, alt: B('P bằng x/(x + 1) trừ đi ngoặc vuông chứa 1/(x − 1) cộng x/(x + 1) trừ 1/(x − 1); hai ô 1/(x − 1) bị gạch chéo.',
          'P equals x/(x + 1) minus a bracket holding 1/(x − 1) plus x/(x + 1) minus 1/(x − 1); the two 1/(x − 1) fractions are crossed out.') },
        prompt: B('Theo con, Vuông nói đúng hay sai?', 'Is Vuong right or wrong?'),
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
          { id: 'extra', text: B('Ở Cặp 2, xem mỗi phân thức phải nhân thêm gì.', 'On Pair 2, see what each fraction must be multiplied by.'), auto: true },
          { id: 'repeat', text: B('Cặp 3 có một nhân tử phải lấy hai lần.', 'In Pair 3 one factor has to be taken twice.'), auto: true }
        ]
      },
      /* ---------- 3. VÌ SAO ---------- */
      why: {
        blocks: [
          { type: 'chain', title: B('Cùng mẫu thì chỉ đếm tử', 'Same bottom: just count tops'), items: [
            { svg: c1a, alt: B('Ba thanh dài bằng nhau, mỗi thanh chia 7 ô: thanh thứ nhất tô 2 ô, thanh thứ hai tô 3 ô, thanh thứ ba tô 5 ô.',
                'Three equal bars each split into 7 cells: 2 shaded, then 3 shaded, giving 5 shaded.'),
              text: B('Hai thanh cùng chia 7 ô nên đếm được: 2 ô rồi thêm 3 ô là 5 ô.', 'Both bars are split into 7 cells, so counting works: 2 cells then 3 more make 5.') },
            { svg: c1b, alt: B('Phân thức 2x/(x − 5) cộng phân thức (10 − 2x)/(x − 5) bằng 10/(x − 5).',
                'The fraction 2x/(x − 5) plus the fraction (10 − 2x)/(x − 5) equals 10/(x − 5).'),
              text: B('Với phân thức cũng vậy: cộng hai tử, giữ nguyên mẫu vì mẫu chỉ cỡ ô.', 'Fractions behave the same way: add the tops and keep the bottom, which only fixes the cell size.') },
            { svg: c1c, alt: B('Phân thức 4x + 8 trên x + 2 viết thành 4(x + 2) trên x + 2 rồi cắt đi, còn 4.',
                'The fraction 4x + 8 over x + 2 is written as 4(x + 2) over x + 2, then cancelled, leaving 4.'),
              text: B('Viết tử thành nhân tử để cắt: 4x + 8 = 4(x + 2), kết quả là 4.', 'Factor the top before cancelling: 4x + 8 = 4(x + 2), so the answer is 4.') }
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
            { svg: c4a, alt: B('1/x + 1/y − 1/x đổi chỗ thành 1/x − 1/x + 1/y, mũi tên nối hai ô 1/x, kết quả 1/y.',
                '1/x + 1/y − 1/x reordered so the two 1/x terms meet, with an arrow between them, giving 1/y.'),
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
            prompt: B('Vì sao cộng hai phân thức cùng mẫu thì giữ nguyên mẫu?', 'Why keep the bottom when adding same-bottom fractions?'),
            figure: { svg: figSame, alt: B('Hai thanh cùng chia 7 ô, phía dưới là ngoặc ghi bảy ô bằng nhau không đổi.',
              'Two bars both split into 7 cells, with a brace under them saying the seven equal cells are unchanged.') },
            options: [
              { text: B('Vì mẫu là cỡ ô, ta chỉ đếm thêm ô', 'The bottom is the cell size, only cells are counted'), correct: true,
                feedback: B('Đúng. Mẫu cho biết một ô to cỡ nào, tử cho biết có bao nhiêu ô như thế.', 'Right. The bottom says how big a cell is, the top says how many.') },
              { text: B('Vì cộng mẫu thì mẫu bị nhân đôi, số nhỏ đi', 'Adding bottoms doubles the bottom, so it shrinks'),
                feedback: B('Mẫu không đổi vì cỡ ô không đổi; đó là lí do ta chỉ cộng tử.', 'The bottom does not change because the cell size does not; that is why only tops are added.') },
              { text: B('Vì quy tắc này chỉ dùng được với số, không dùng với biến', 'The rule only works for numbers, not letters'),
                feedback: B('Ngược lại: phân thức có biến vẫn cộng được khi hai mẫu giống nhau.', 'The opposite: fractions with a variable still add when the two bottoms match.') },
              { text: B('Vì tử và mẫu luôn bằng nhau sau khi cộng', 'Tops and bottoms are always equal after adding'),
                feedback: B('Không có mối liên hệ nào như vậy; hãy thử với 2/7 + 3/7.', 'No such link exists; try it with 2/7 + 3/7.') }
            ],
            explain: B('Hai phân thức cùng mẫu là hai đám ô cùng cỡ, nên phép cộng chỉ là đếm số ô: tử cộng tử, mẫu giữ nguyên.',
              'Same-bottom fractions are piles of equally sized cells, so adding just counts cells: tops add, bottom stays.') } },
          { type: 'check', question: {
            id: 'check-mtc', type: 'mcq', kind: 'explain', skills: ['concept', 'visual'],
            notes: notes('Cụm 2 · Quy đồng rồi cộng, trừ · kiểm tra hiểu', 'Cluster 2 · common denominator first · understanding check'),
            prompt: B('Vì sao mẫu chung của 1/(x² − 4) và 3/(x − 2) là x² − 4?', 'Why is x² − 4 the common bottom of 1/(x² − 4) and 3/(x − 2)?'),
            figure: { svg: figMtc, alt: B('Hàng trên hai khối (x − 2) và (x + 2) cho mẫu x² − 4; hàng dưới một khối (x − 2) trùng với khối phía trên.',
              'Top row has blocks (x − 2) and (x + 2) for x² − 4; the bottom row block (x − 2) matches the one above.') },
            options: [
              { text: B('Vì x² − 4 chứa đủ nhân tử của cả hai mẫu', 'x² − 4 already holds every factor of both'), correct: true,
                feedback: B('Đúng. x² − 4 = (x − 2)(x + 2), nên chia hết cho cả x − 2 lẫn chính nó.', 'Right. x² − 4 = (x − 2)(x + 2), so both bottoms divide it.') },
              { text: B('Vì lấy tích hai mẫu luôn cho mẫu chung nhỏ nhất', 'The product of two bottoms is always smallest'),
                feedback: B('Tích thì dùng được nhưng thừa nhân tử: (x − 2) đã nằm trong x² − 4 rồi.', 'A product works but repeats a factor: (x − 2) is already inside x² − 4.') },
              { text: B('Vì hai mẫu này không có nhân tử chung nào', 'These two bottoms share no factor at all'),
                feedback: B('Chúng có nhân tử chung là x − 2, đó chính là lí do mẫu chung gọn hơn tích.', 'They do share x − 2, which is exactly why the common bottom is smaller.') }
            ],
            explain: B('Mẫu chung gọn nhất lấy mỗi nhân tử đúng số lần nó xuất hiện nhiều nhất trong hai mẫu, không lấy trùng.',
              'The smallest common bottom takes each factor as many times as it appears most often, never twice for nothing.') } },
          { type: 'check', question: {
            id: 'check-sign', type: 'mcq', kind: 'what-if', skills: ['reason', 'concept'],
            notes: notes('Cụm 3 · Dấu trừ và quy tắc dấu ngoặc · kiểm tra hiểu', 'Cluster 3 · minus signs and brackets · understanding check'),
            prompt: B('Bỏ ngoặc ở A − [B − (B + C)] thì hạng tử C thành gì?', 'Removing brackets in A − [B − (B + C)], what happens to C?'),
            options: [
              { text: B('Thành +C, vì dấu trừ nhân vào từng hạng tử trong ngoặc', 'It becomes +C, since the minus hits every term'), correct: true,
                feedback: B('Đúng. Mỗi dấu trừ đứng trước ngoặc lật dấu của mọi hạng tử bên trong.', 'Right. Each minus before a bracket flips every term inside it.') },
              { text: B('Vẫn là −C, vì chỉ hạng tử đầu trong ngoặc đổi dấu', 'Still −C, since only the first term flips'),
                feedback: B('Sai. Dấu trừ phân phối cho từng hạng tử, không riêng hạng tử đầu.', 'Wrong. The minus spreads to every term, not just the first.') },
              { text: B('Thành +C, vì C nằm ở cuối nên luôn đổi dấu', 'It becomes +C, since last terms always flip'),
                feedback: B('Vị trí không quyết định; dấu đứng trước ngoặc mới quyết định.', 'Position decides nothing; the sign in front of the bracket does.') }
            ],
            explain: B('A − [B − (B + C)] = A − B + B + C = A + C: ngoặc tròn bị lật dấu rồi, ngoặc vuông lật dấu lần nữa.',
              'A − [B − (B + C)] = A − B + B + C = A + C: the round bracket flips, then the square bracket flips too.') } },
          { type: 'check', question: {
            id: 'check-mult', type: 'mcq', kind: 'explain', skills: ['concept'],
            notes: notes('Cụm 4 · Nhân và chia phân thức · kiểm tra hiểu', 'Cluster 4 · multiplying and dividing fractions · understanding check'),
            prompt: B('Khi chia A/B cho C/D, phân thức nào bị lật ngược?', 'When dividing A/B by C/D, which fraction gets flipped?'),
            figure: { svg: figMult, alt: B('A trên B chia C trên D bằng A trên B nhân với ô hỏi đáp bị lật; mũi tên cong từ C/D tới ô đó.',
              'A over B divided by C over D equals A over B times a flipped question box; a curved arrow goes from C/D to it.') },
            options: [
              { text: B('Phân thức sau dấu chia, là C/D', 'The one after the division sign, C/D'), correct: true,
                feedback: B('Đúng. Chia cho C/D tức là nhân với nghịch đảo D/C.', 'Right. Dividing by C/D means multiplying by its reciprocal D/C.') },
              { text: B('Phân thức trước dấu chia, là A/B', 'The one before the division sign, A/B'),
                feedback: B('Phân thức trước giữ nguyên; chỉ phân thức đem chia mới bị lật.', 'The first fraction stays; only the divisor is turned over.') },
              { text: B('Cả hai phân thức đều bị lật ngược', 'Both fractions get flipped'),
                feedback: B('Lật cả hai thì tích không đổi giá trị, tức là con đang làm phép nhân.', 'Flipping both keeps the product the same, so that is a multiplication.') }
            ],
            explain: B('A/B : C/D = A/B · D/C, với C/D ≠ 0 (tức là C ≠ 0 và D ≠ 0). Nghịch đảo của C/D là D/C vì tích của chúng bằng 1.',
              'A/B : C/D = A/B · D/C, with C/D ≠ 0 (so C ≠ 0 and D ≠ 0). D/C is the reciprocal of C/D because their product is 1.') } },
          { type: 'check', question: {
            id: 'check-fast', type: 'mcq', kind: 'predict', skills: ['reason', 'compute'],
            notes: notes('Cụm 5 · Tính nhanh nhờ tính chất · kiểm tra hiểu', 'Cluster 5 · quick working with properties · understanding check'),
            prompt: B('Tổng 1/2 + 1/6 + 1/12 tính nhanh nhất bằng cách nào?', 'How is 1/2 + 1/6 + 1/12 quickest to add?'),
            figure: { svg: figFast, alt: B('Ba phân thức 1 trên 1·2, 1 trên 2·3, 1 trên 3·4 cộng lại bằng 3/4; các số hạng giữa bị gạch.',
              'Three fractions 1 over 1·2, 1 over 2·3, 1 over 3·4 add to 3/4; the middle terms are crossed out.') },
            options: [
              { text: B('Viết mỗi số hạng thành hiệu rồi triệt tiêu', 'Write each term as a difference and cancel'), correct: true,
                feedback: B('1/2 = 1 − 1/2, 1/6 = 1/2 − 1/3, 1/12 = 1/3 − 1/4; còn lại 1 − 1/4 = 3/4.', '1/2 = 1 − 1/2, 1/6 = 1/2 − 1/3, 1/12 = 1/3 − 1/4; what is left is 1 − 1/4 = 3/4.') },
              { text: B('Quy đồng mẫu ba số hạng rồi cộng tử', 'Find one bottom for three terms, then add'),
                feedback: B('Cách này ra đáp số nhưng chậm hơn: phải tìm mẫu 12 và cộng ba tử.', 'This works but is slower: a bottom of 12 and three tops to add.') },
              { text: B('Cộng ba tử được 3 rồi chia 20', 'Add the three tops to get 3, divide by 20'),
                feedback: B('Tử không tự cộng với một mẫu lấy từ đâu đó; mẫu chung ở đây là 12.', 'Tops cannot be added over a made-up bottom; the shared bottom is 12.') }
            ],
            explain: B('1/(n(n + 1)) = 1/n − 1/(n + 1), nên dãy cộng rút thành số đầu trừ số cuối.',
              '1/(n(n + 1)) = 1/n − 1/(n + 1), so the chain collapses to first minus last.') } }
        ]
      },
      /* ---------- 4. TÓM TẮT ---------- */
      summary: {
        figure: { svg: figSummary, alt: B('Ô trên cùng ghi bốn phép tính, bốn ô xếp bên dưới: cùng mẫu thì cộng tử, khác mẫu thì quy đồng, nhân thì cắt, chia thì lật.',
          'A top box labelled four operations, with four boxes listed below it: same bottom add tops, different bottom recut, multiply cancel, divide flip.') },
        keyPoints: [
          { svg: kp1, alt: B('A trên M cộng B trên M bằng A + B trên M.', 'A over M plus B over M equals A + B over M.'),
            text: B('Cộng, trừ: chỉ tử đổi, mẫu giữ nguyên.', 'Add or subtract: tops change, bottom stays.') },
          { svg: kp2, alt: B('Ba khối nhân tử, khối cuối nét đứt vì thừa.', 'Three factor blocks, the last one dashed because it is extra.'),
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
            { text: B('(12 − 2x)/(x − 5)', '(12 − 2x)/(x − 5)'),
              feedback: B('2x + 10 − 2x triệt tiêu 2x, không còn 12 − 2x đâu.', 'In 2x + 10 − 2x the 2x cancels, so 12 − 2x does not survive.') }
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
          figure: { svg: figChoose, alt: B('Hai hàng khối nhân tử: (x − 3), (x + 3) và (x + 2), (x + 3).',
            'Two rows of factor blocks: (x − 3), (x + 3) and (x + 2), (x + 3).') },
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
            { text: B('Đổi thành −3/(x − 1)', 'Rewrite it as −3/(x − 1)'), correct: true,
              feedback: B('1 − x = −(x − 1), nên 3/(1 − x) = −3/(x − 1).', '1 − x = −(x − 1), so 3/(1 − x) = −3/(x − 1).') },
            { text: B('Nhân cả tử lẫn mẫu với x − 1', 'Multiply top and bottom by x − 1'),
              feedback: B('Làm vậy mẫu thành (1 − x)(x − 1), không ra x(x − 1). Phải đổi dấu trước.', 'That gives (1 − x)(x − 1), not x(x − 1). The sign must go first.') },
            { text: B('Giữ nguyên vì 1 − x cũng là x − 1', 'Leave it, since 1 − x is the same as x − 1'),
              feedback: B('Hai mẫu đối nhau chứ không bằng nhau; thử x = 3 thì 1 − 3 = −2.', 'They are opposites, not equal: at x = 3, 1 − 3 = −2.') }
          ],
          explain: B('Sau khi đổi dấu, nhân tử phụ của phân thức thứ hai là x, nên tổng là (5(x − 1) − 3x)/(x(x − 1)) = (2x − 5)/(x(x − 1)).',
            'After the sign change its extra factor is x, so the sum is (5(x − 1) − 3x)/(x(x − 1)) = (2x − 5)/(x(x − 1)).'),
          hint: B('Hai mẫu đối nhau thì dấu của tử thay đổi thế nào?', 'When two bottoms are opposites, what happens to the top sign?') },
        { id: 'p-bracket', type: 'mcq', kind: 'predict', skills: ['reason', 'compute'],
          notes: notes('Cụm 3 · Dấu trừ và quy tắc dấu ngoặc', 'Cluster 3 · minus signs and brackets'),
          prompt: B('Rút gọn (5x)/(x + 1) − [(3x)/(x + 1) − (2x + 4)/(x + 1)] thì được bao nhiêu?',
            'Simplify (5x)/(x + 1) − [(3x)/(x + 1) − (2x + 4)/(x + 1)].'),
          figure: { svg: figBracket, alt: B('Ba dòng: A trừ ngoặc vuông B trừ ngoặc tròn B cộng C; bằng A − B + B + C; bằng A + C.',
            'Three lines: A minus a bracket B minus a bracket B plus C; then A − B + B + C; then A + C.') },
          options: [
            { text: B('4', '4'), correct: true,
              feedback: B('Tử thành 5x − 3x + 2x + 4 = 4x + 4 = 4(x + 1), cắt mẫu còn 4.', 'The top becomes 5x − 3x + 2x + 4 = 4x + 4 = 4(x + 1), which cancels to 4.') },
            { text: B('−4/(x + 1)', '−4/(x + 1)'),
              feedback: B('Con bỏ ngoặc mà không đổi dấu: 5x − 3x − 2x − 4 = −4.', 'You dropped the bracket without flipping signs: 5x − 3x − 2x − 4 = −4.'),
              gate: { prompt: B('Dấu trừ đứng trước ngoặc vuông làm gì với hạng tử cuối?', 'What does the minus before the square bracket do to the last term?'), options: [
                { text: B('Đổi −(2x + 4) thành +(2x + 4)', 'It turns −(2x + 4) into +(2x + 4)'), correct: true },
                { text: B('Giữ nguyên vì nó ở cuối ngoặc', 'Nothing, because it is last in the bracket'), feedback: B('Mọi hạng tử trong ngoặc đều đổi dấu.', 'Every term inside the bracket flips.') },
                { text: B('Đổi dấu riêng hạng tử đầu tiên', 'Only the first term flips'), feedback: B('Chỉ đổi đầu tiên là sót hạng tử sau.', 'Flipping only the first leaves the rest wrong.') }
              ] } },
            { text: B('4/(x + 1)', '4/(x + 1)'),
              feedback: B('Con đổi dấu một hạng tử, quên hạng tử kia: 5x − 3x − 2x + 4 = 4.', 'You flipped one term and missed the other: 5x − 3x − 2x + 4 = 4.') },
            { text: B('(4x + 4)/(x + 1)', '(4x + 4)/(x + 1)'),
              feedback: B('Đúng tử nhưng chưa rút gọn; 4x + 4 = 4(x + 1) thì cắt được mẫu.', 'Right top but not simplified: 4x + 4 = 4(x + 1) cancels the bottom.') }
          ],
          explain: B('Bỏ ngoặc vuông thì cả hai hạng tử bên trong đổi dấu; tử còn 4x + 4, cắt (x + 1) nên kết quả là 4.',
            'Removing the square bracket flips both terms inside; the top is 4x + 4, and (x + 1) cancels, leaving 4.'),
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
        { id: 'p-div-error', type: 'mcq', kind: 'find-error', skills: ['reason', 'concept'],
          notes: notes('Cụm 4 · Nhân và chia phân thức · tìm lỗi', 'Cluster 4 · multiplying and dividing · find the error'),
          prompt: B('Minh viết (x + 2)/3 : (x + 2)/(x − 1) = (x + 2)/3 · (x + 2)/(x − 1). Minh sai ở đâu?',
            'Minh wrote (x + 2)/3 : (x + 2)/(x − 1) = (x + 2)/3 · (x + 2)/(x − 1). Where is the mistake?'),
          options: [
            { text: B('Chưa lật phân thức sau dấu chia', 'The divisor was not turned over'), correct: true,
              feedback: B('Đúng. Phải nhân với (x − 1)/(x + 2), kết quả (x − 1)/3.', 'Right. Multiply by (x − 1)/(x + 2), giving (x − 1)/3.') },
            { text: B('Quên rút gọn nhân tử x + 2 trước khi tính', 'Forgot to cancel the factor x + 2 before computing'),
              feedback: B('Cắt nhân tử chung thì vẫn đúng; lỗi nằm ở chỗ chưa lật phân thức chia.', 'Cancelling is fine; the slip is that the divisor was not flipped.') },
            { text: B('Phải lật phân thức trước dấu chia mới đúng', 'The fraction before the division sign is the one to flip'),
              feedback: B('Lật phân thức bị chia thì ra một tích khác hẳn.', 'Flipping the dividend gives a quite different product.') }
          ],
          explain: B('(x + 2)/3 : (x + 2)/(x − 1) = (x + 2)/3 · (x − 1)/(x + 2) = (x − 1)/3, với x ≠ 1 và x ≠ −2.',
            '(x + 2)/3 : (x + 2)/(x − 1) = (x + 2)/3 · (x − 1)/(x + 2) = (x − 1)/3, for x ≠ 1 and x ≠ −2.') },
        { id: 'p-classify-op', type: 'classify', kind: 'explain', skills: ['concept', 'reason'],
          notes: notes('Cụm 4 · Nhân và chia phân thức · chọn thao tác đầu', 'Cluster 4 · which first move: multiply, divide or add'),
          prompt: B('Mỗi biểu thức nên bắt đầu bằng việc nào?', 'Which first move suits each expression?'),
          buckets: [
            { id: 'cut', label: B('Cắt nhân tử chung', 'Cancel a common factor') },
            { id: 'qd', label: B('Quy đồng mẫu', 'Find a common bottom') },
            { id: 'flip', label: B('Lật phân thức sau dấu chia', 'Flip the divisor') }
          ],
          items: [
            { text: B('3x/(x + 2) · (x + 2)/(6x²)', '3x/(x + 2) · (x + 2)/(6x²)'), bucket: 'cut',
              feedback: B('Tích thì không cần mẫu chung; cắt (x + 2) và 3x luôn.', 'A product needs no common bottom; cancel (x + 2) and 3x right away.') },
            { text: B('2/x + 3/(x + 1)', '2/x + 3/(x + 1)'), bucket: 'qd',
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
        { id: 'p-fast', type: 'mcq', kind: 'explain', skills: ['reason', 'compute'],
          notes: notes('Cụm 5 · Tính nhanh nhờ tính chất · dãy triệt tiêu', 'Cluster 5 · quick working · telescoping'),
          prompt: B('Cách nào tính nhanh nhất tổng 1/(1·2) + 1/(2·3) + 1/(3·4)?', 'Which way is quickest for 1/(1·2) + 1/(2·3) + 1/(3·4)?'),
          options: [
            { text: B('Viết mỗi số hạng thành hiệu rồi triệt tiêu', 'Write each term as a difference, then cancel'), correct: true,
              feedback: B('1/(n(n + 1)) = 1/n − 1/(n + 1); còn lại 1 − 1/4 = 3/4.', '1/(n(n + 1)) = 1/n − 1/(n + 1); what is left is 1 − 1/4 = 3/4.') },
            { text: B('Quy đồng mẫu ba số hạng rồi cộng tử', 'Put all three over one bottom, then add'),
              feedback: B('Vẫn ra đáp số nhưng phải tìm mẫu 12 và cộng ba tử.', 'It works but needs a bottom of 12 and three tops to add.') },
            { text: B('Cộng ba tử được 3, lấy 3 chia 9', 'Add the tops to get 3, then divide by 9'),
              feedback: B('Mẫu ở đây là 2, 6, 12 chứ không phải ba mẫu bằng nhau.', 'The bottoms are 2, 6, 12, not three equal ones.') }
          ],
          explain: B('Tổng = 1 − 1/2 + 1/2 − 1/3 + 1/3 − 1/4 = 1 − 1/4 = 3/4; tính chất kết hợp cho phép bỏ hết số hạng giữa.',
            'The sum is 1 − 1/2 + 1/2 − 1/3 + 1/3 − 1/4 = 1 − 1/4 = 3/4; associativity drops all middle terms.'),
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
        figure: { svg: figBoat, alt: B('Hai dải nước: xuôi dòng 12 km với vận tốc 8 + x, ngược dòng 12 km với vận tốc 8 − x.',
          'Two water lanes: 12 km downstream at speed 8 + x, 12 km upstream at speed 8 − x.') },
        questions: [
          { id: 'a-boat', type: 'mcq', kind: 'real-world', skills: ['apply', 'reason'],
            notes: notes('Cụm 2 · Quy đồng rồi cộng, trừ · bài toán dòng nước (SGK tr. 19 = PDF 20)',
              'Cluster 2 · common bottom · river problem (SGK p. 19 = PDF 20)'),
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
            notes: notes('Cụm 4 · Nhân và chia phân thức · nối phép nhân đa thức (SGK tr. 20 = PDF 21)',
              'Cluster 4 · multiplying fractions · links to polynomial products (SGK p. 20 = PDF 21)'),
            prompt: B('Nhân (2x − 1)/(x + 3) với (x − 1)/(2x) thì tử của tích là đa thức nào?',
              'Multiplying (2x − 1)/(x + 3) by (x − 1)/(2x), which polynomial is the top of the product?'),
            figure: {
              svg: "<svg viewBox=\"0 0 400 371\" role=\"img\" aria-label=\"Sơ đồ nối nhân phân thức đại số với nhân đa thức\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"139\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Nhân hai phân thức</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Multiply two fractions</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"103\" font-size=\"22\">(2x − 1) · (x − 1)</text><text x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"135\" font-size=\"22\">(x + 3) · 2x</text><path d=\"M200,159 L200,187 M193,178 L200,187 L207,178\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"193\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"227\" font-size=\"22\">Bài trước: Nhân đa thức</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"250\" font-size=\"18\">Earlier: Multiply polynomials</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"284\" font-size=\"24\">(2x − 1)(x − 1) = ?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"316\" font-size=\"22\">Nhân từng hạng tử rồi thu gọn</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"339\" font-size=\"18\">Expand each term and simplify</text></g></svg>",
              alt: B('Tử của tích chính là phép nhân hai đa thức (2x − 1)(x − 1) đã học ở bài trước.', 'The numerator of the product is the polynomial product (2x − 1)(x − 1) from earlier.')
            },
            options: [
              { text: B('2x² − 3x + 1', '2x² − 3x + 1'), correct: true,
                feedback: B('(2x − 1)(x − 1) = 2x² − 2x − x + 1.', '(2x − 1)(x − 1) = 2x² − 2x − x + 1.') },
              { text: B('2x² − 3x − 1', '2x² − 3x − 1'),
                feedback: B('(−1)·(−1) = +1, dấu hằng số bị con đổi sai.', '(−1)·(−1) = +1, the constant sign is wrong.') },
              { text: B('2x² + x − 1', '2x² + x − 1'),
                feedback: B('Đây là tích (2x + 1)(x − 1); đề bài có 2x − 1.', 'That is (2x + 1)(x − 1); the question has 2x − 1.') }
            ],
            explain: B('Tử nhân tử theo phép nhân đa thức lớp 8; mẫu là (x + 3)·2x, không rút gọn thêm được.',
              'Tops multiply by the polynomial rule; the bottom is (x + 3)·2x and nothing cancels further.') },
          { id: 'a-domain', type: 'mcq', kind: 'connect', skills: ['concept', 'reason'],
            notes: notes('Cụm 3 · Dấu và ngoặc, nối điều kiện xác định (SGK tr. 24 = PDF 25)',
              'Cluster 3 · brackets and the defined condition link (SGK p. 24 = PDF 25)'),
            prompt: B('Lan rút gọn (x² − 8x + 16)/(16 − x²) + (3x + 12)/(x + 4) thành (2x + 16)/(x + 4), rồi thay x = 4 và kết luận P = 3. Vì sao sai?',
              'Lan simplified (x² − 8x + 16)/(16 − x²) + (3x + 12)/(x + 4) to (2x + 16)/(x + 4), then substituted x = 4 and claimed P = 3. Why is that wrong?'),
            options: [
              { text: B('x = 4 làm mẫu 16 − x² bằng 0', 'x = 4 makes the bottom 16 − x² zero'), correct: true,
                feedback: B('Biểu thức ban đầu không xác định tại x = 4 nên không có giá trị để tính.', 'The original expression is undefined at x = 4, so there is no value to compute.') },
              { text: B('Rút gọn xong chỉ cần x + 4 ≠ 0 nên x = 4 dùng được', 'After simplifying only x + 4 ≠ 0 matters, so 4 is fine'),
                feedback: B('Điều kiện lấy theo mẫu ban đầu, trước khi rút gọn.', 'The condition comes from the original bottoms, before cancelling.'),
                gate: { prompt: B('Ngoài x ≠ −4, biểu thức ban đầu còn cần điều kiện gì?', 'Besides x ≠ −4, what else does the original expression need?'), options: [
                  { text: B('x ≠ 4, vì 16 − x² = (4 − x)(4 + x)', 'x ≠ 4, since 16 − x² = (4 − x)(4 + x)'), correct: true },
                  { text: B('Không cần thêm gì', 'Nothing else'), feedback: B('Mẫu 16 − x² còn có nhân tử 4 − x.', 'The bottom 16 − x² also has the factor 4 − x.') },
                  { text: B('x ≠ 16', 'x ≠ 16'), feedback: B('16 − x² = 0 khi x² = 16, tức x = 4 hoặc x = −4.', '16 − x² = 0 when x² = 16, so x = 4 or x = −4.') }
                ] } },
              { text: B('Giá trị đúng phải là 3,5 vì con tính nhầm tử', 'The value should be 3.5, from a slip in the top'),
                feedback: B('Tử 2x + 16 tại x = 4 bằng 24, chia 8 được 3; lỗi không ở phép tính.', '2x + 16 is 24 at x = 4, so 3 is the arithmetic; the fault is elsewhere.') }
            ],
            explain: B('Với x ≠ ±4 thì P = (2x + 16)/(x + 4); tại x = 12 được 40/16 = 2,5. Còn x = 4 thì biểu thức vô nghĩa.',
              'For x ≠ ±4 the sum is (2x + 16)/(x + 4), which is 40/16 = 2.5 at x = 12. At x = 4 the expression has no meaning.') },
          { id: 'a-bracket-order', type: 'order', kind: 'explain', skills: ['reason'],
            notes: notes('Cụm 3 · Dấu trừ và quy tắc dấu ngoặc · thứ tự bước', 'Cluster 3 · minus and brackets · ordering the steps'),
            prompt: B('Sắp xếp bốn bước để rút gọn P = 2/(3x + 1) + [4/(5x − 2) − (4/(5x − 2) + 2/(3x + 1))].',
              'Order the four steps that simplify P = 2/(3x + 1) + [4/(5x − 2) − (4/(5x − 2) + 2/(3x + 1))].'),
            items: [
              { text: B('Bỏ ngoặc tròn: đổi dấu cả hai hạng tử', 'Drop the round bracket: flip both signs') },
              { text: B('Bỏ ngoặc vuông: dấu cộng nên giữ nguyên', 'Drop the square bracket: a plus keeps signs') },
              { text: B('Nhóm theo mẫu: [2/(3x + 1) − 2/(3x + 1)] và [4/(5x − 2) − 4/(5x − 2)]', 'Group by bottom: [2/(3x + 1) − 2/(3x + 1)] and [4/(5x − 2) − 4/(5x − 2)]') },
              { text: B('Kết luận mỗi nhóm bằng 0 nên P = 0', 'Conclude each group is 0, so P = 0') }
            ],
            wrongFeedback: B('Phải bỏ ngoặc từ trong ra ngoài, rồi mới nhóm các phân thức cùng mẫu.',
              'Brackets come off inside-out; only then can matching bottoms be grouped.'),
            explain: B('Có tới hai lớp ngoặc nên xử lí ngoặc trước, dùng tính chất giao hoán và kết hợp sau.',
              'Two layers of brackets: handle them first, then use commutativity and associativity.') },
          { id: 'a-value', type: 'numeric', kind: 'compute', skills: ['compute', 'apply'],
            notes: notes('Cụm 5 · Tính nhanh nhờ tính chất · rút gọn rồi tính (SGK tr. 24 = PDF 25)',
              'Cluster 5 · quick working · simplify then evaluate (SGK p. 24 = PDF 25)'),
            prompt: B('Rút gọn (x² − 8x + 16)/(16 − x²) + (3x + 12)/(x + 4) rồi tính tại x = 12. Nhập kết quả.',
              'Simplify (x² − 8x + 16)/(16 − x²) + (3x + 12)/(x + 4) and evaluate at x = 12. Enter the value.'),
            answer: 2.5, tolerance: 0.01,
            wrongFeedback: B('Tử chung là 2x + 16; tại x = 12 được 40 chia 16 bằng 2,5.',
              'The shared top is 2x + 16; at x = 12 that is 40 over 16, so 2.5.'),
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
        { id: 'rule-opposite', front: B('Hai mẫu đối nhau, ví dụ 1 − x và x − 1: sử lí sao?', 'Two opposite bottoms such as 1 − x and x − 1: what now?'),
          back: B('Đổi 3/(1 − x) = −3/(x − 1): dồn dấu trừ lên tử rồi mới quy đồng.', 'Write 3/(1 − x) = −3/(x − 1): move the minus to the top, then find a common bottom.') },
        { id: 'rule-bracket', front: B('Bỏ ngoặc có dấu trừ phía trước thì làm gì?', 'A bracket with a minus in front: what to do?'),
          back: B('Đổi dấu mọi hạng tử trong ngoặc, không chỉ hạng tử đầu.', 'Flip the sign of every term inside, not only the first.') },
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
